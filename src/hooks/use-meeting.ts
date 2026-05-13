import { useCallback, useEffect, useRef, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import { useMeetingStore } from '@/stores/meeting-store'
import { useEvaluationStore } from '@/stores/evaluation-store'
import type { MeetingParticipant } from '@/types'

const SIGNALING_URL = import.meta.env.VITE_WS_URL
const ICE_SERVERS: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
}

interface JoinOptions {
  sessionId: string
  userId: string
  name: string
  avatar?: string
  token?: string | null
}

interface UseMeetingResult {
  isLoading: boolean
  error: string | null
  sessionId: string
  localStream: MediaStream | null
  participants: MeetingParticipant[]
  isMicMuted: boolean
  isCameraOff: boolean
  isScreenSharing: boolean
  audioLevel: number
  isMeetingStarted: boolean
  startMeeting: () => Promise<void>
  leaveMeeting: () => void
  toggleMic: () => void
  toggleCamera: () => void
  toggleScreenShare: () => Promise<void>
  sendMessage: (message: string) => void
  permissionState: {
    camera: PermissionState | 'unsupported'
    microphone: PermissionState | 'unsupported'
  }
}

export function useMeeting(joinOptions: JoinOptions): UseMeetingResult {
  const {
    localStream,
    isMicMuted,
    isCameraOff,
    isScreenSharing,
    audioLevel,
    participants,
    setLocalStream,
    setMicMuted,
    setCameraOff,
    setScreenSharing,
    setAudioLevel,
    setActiveSpeakerId,
    addParticipant,
    updateParticipant,
    removeParticipant,
    resetMeeting,
  } = useMeetingStore()

  const { startSession, addTranscriptEntry, addInsight, updateLiveData, addChatMessage, setAiState } = useEvaluationStore()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isMeetingStarted, setIsMeetingStarted] = useState(false)
  const [permissionState, setPermissionState] = useState<{
    camera: PermissionState | 'unsupported'
    microphone: PermissionState | 'unsupported'
  }>({ camera: 'unsupported', microphone: 'unsupported' })

  const socketRef = useRef<Socket | null>(null)
  const peerConnectionsRef = useRef<Record<string, RTCPeerConnection>>({})
  const audioAnalyzersRef = useRef<Record<string, { analyser: AnalyserNode; audioContext: AudioContext; raf: number }>>({})
  const screenTrackRef = useRef<MediaStreamTrack | null>(null)
  const localAudioAnalyzerRef = useRef<{ analyser: AnalyserNode; audioContext: AudioContext; raf: number } | null>(null)
  const sessionIdRef = useRef(joinOptions.sessionId)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const recordingIntervalRef = useRef<number | null>(null)
  const cameraTrackRef = useRef<MediaStreamTrack | null>(null)
  const leaveMeetingRef = useRef<() => void>(() => {})

  const createAudioAnalyzer = useCallback(
    (stream: MediaStream, socketId: string, isLocal = false) => {
      try {
        const audioContext = new AudioContext()
        const source = audioContext.createMediaStreamSource(stream)
        const analyser = audioContext.createAnalyser()
        analyser.fftSize = 256
        source.connect(analyser)
        const dataArray = new Uint8Array(analyser.frequencyBinCount)

        const update = () => {
          analyser.getByteFrequencyData(dataArray)
          const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length
          const normalized = Math.min(1, average / 150)

          if (isLocal) {
            setAudioLevel(normalized)
            setActiveSpeakerId(normalized > 0.15 ? 'local' : null)
          } else {
            updateParticipant(socketId, { isSpeaking: normalized > 0.15 })
          }

          const raf = requestAnimationFrame(update)
          const current = audioAnalyzersRef.current[socketId]
          if (current) {
            current.raf = raf
          }
        }

        const raf = requestAnimationFrame(update)
        audioAnalyzersRef.current[socketId] = { analyser, audioContext, raf }
      } catch (err) {
        console.warn('Audio analyzer failed', err)
      }
    },
    [setActiveSpeakerId, setAudioLevel, updateParticipant]
  )

  const stopAudioAnalyzer = useCallback((socketId: string) => {
    const analyzerData = audioAnalyzersRef.current[socketId]
    if (!analyzerData) return
    cancelAnimationFrame(analyzerData.raf)
    analyzerData.audioContext.close().catch(() => {})
    delete audioAnalyzersRef.current[socketId]
  }, [])

  const createPeerConnection = useCallback(
    (peerSocketId: string) => {
      if (peerConnectionsRef.current[peerSocketId]) {
        return peerConnectionsRef.current[peerSocketId]
      }

      const pc = new RTCPeerConnection(ICE_SERVERS)
      peerConnectionsRef.current[peerSocketId] = pc

      pc.onicecandidate = (event) => {
        if (event.candidate && socketRef.current) {
          socketRef.current.emit('webrtc:ice-candidate', {
            target: peerSocketId,
            candidate: event.candidate,
            sessionId: sessionIdRef.current,
          })
        }
      }

      pc.ontrack = (event) => {
        const stream = event.streams[0]
        if (!stream) return

        addParticipant({
          socketId: peerSocketId,
          userId: peerSocketId,
          stream,
          isSpeaking: false,
          isScreenShare: event.track.kind === 'video' && stream.getVideoTracks().some((track) => track.label.includes('screen')),
        })

        createAudioAnalyzer(stream, peerSocketId)
      }

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected') {
          removeParticipant(peerSocketId)
          delete peerConnectionsRef.current[peerSocketId]
          stopAudioAnalyzer(peerSocketId)
        }
      }

      if (localStream) {
        localStream.getTracks().forEach((track) => pc.addTrack(track, localStream))
      }

      return pc
    },
    [addParticipant, localStream, removeParticipant, createAudioAnalyzer, stopAudioAnalyzer]
  )

  const cleanupPeer = useCallback((peerSocketId: string) => {
    const pc = peerConnectionsRef.current[peerSocketId]
    if (pc) {
      pc.close()
      delete peerConnectionsRef.current[peerSocketId]
    }
    removeParticipant(peerSocketId)
    stopAudioAnalyzer(peerSocketId)
  }, [removeParticipant, stopAudioAnalyzer])

  const initializeSocket = useCallback(async () => {
    if (socketRef.current) return
    const socketOptions = {
      transports: ['websocket'],
      autoConnect: false,
      path: '/socket.io',
      auth: {
        token: joinOptions.token,
        userId: joinOptions.userId,
        name: joinOptions.name,
      },
    }

    const socket = SIGNALING_URL ? io(SIGNALING_URL, socketOptions) : io(socketOptions)

    socketRef.current = socket

    socket.on('connect', () => {
      socket.emit('webrtc:join', {
        sessionId: joinOptions.sessionId,
        userId: joinOptions.userId,
        name: joinOptions.name,
        avatar: joinOptions.avatar,
      })
      socket.emit('evaluation:join', {
        sessionId: joinOptions.sessionId,
        userId: joinOptions.userId,
      })
    })

    socket.on('webrtc:peers', async (data: { peerIds: string[] }) => {
      for (const peerSocketId of data.peerIds) {
        const pc = createPeerConnection(peerSocketId)
        const offer = await pc.createOffer()
        await pc.setLocalDescription(offer)
        socket.emit('webrtc:offer', {
          target: peerSocketId,
          sdp: offer,
          sessionId: joinOptions.sessionId,
          userId: joinOptions.userId,
        })
      }
    })

    socket.on('webrtc:new-peer', async (data: { socketId: string; userId?: string; name?: string; avatar?: string }) => {
      const { socketId: peerSocketId, userId, name, avatar } = data
      addParticipant({
        socketId: peerSocketId,
        userId,
        name,
        avatar,
        stream: new MediaStream(),
        isSpeaking: false,
      })
    })

    socket.on('webrtc:offer', async (payload: { from: string; sdp: RTCSessionDescriptionInit }) => {
      const { from: peerSocketId, sdp } = payload
      const pc = createPeerConnection(peerSocketId)
      await pc.setRemoteDescription(new RTCSessionDescription(sdp))
      const answer = await pc.createAnswer()
      await pc.setLocalDescription(answer)
      socket.emit('webrtc:answer', {
        target: peerSocketId,
        sdp: answer,
        sessionId: joinOptions.sessionId,
      })
    })

    socket.on('webrtc:answer', async (payload: { from: string; sdp: RTCSessionDescriptionInit }) => {
      const { from: peerSocketId, sdp } = payload
      const pc = peerConnectionsRef.current[peerSocketId]
      if (!pc) return
      await pc.setRemoteDescription(new RTCSessionDescription(sdp))
    })

    socket.on('webrtc:ice-candidate', async (payload: { from: string; candidate: RTCIceCandidateInit }) => {
      const pc = peerConnectionsRef.current[payload.from]
      if (!pc || !payload.candidate) return
      await pc.addIceCandidate(new RTCIceCandidate(payload.candidate)).catch(() => {})
    })

    socket.on('webrtc:peer-left', (data: { socketId: string }) => {
      cleanupPeer(data.socketId)
    })

    socket.on('evaluation:joined', () => {
      startSession(joinOptions.sessionId)
      
      // Start recording audio for AI evaluation in discrete chunks
      // Start native speech recognition for real-time transcription
      if (localStream) {
        // @ts-ignore
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        if (SpeechRecognition && !recordingIntervalRef.current) {
          try {
            const recognition = new SpeechRecognition()
            recognition.continuous = true
            recognition.interimResults = false // Only send finalized phrases
            recognition.lang = 'en-US'

            recognition.onresult = (event: any) => {
              const result = event.results[event.results.length - 1]
              if (result.isFinal) {
                const transcript = result[0].transcript
                if (socketRef.current) {
                  socketRef.current.emit('evaluation:transcript_chunk', {
                    sessionId: joinOptions.sessionId,
                    text: transcript,
                    timestamp: Date.now()
                  })
                }
              }
            }

            recognition.onerror = (event: any) => {
              console.warn('Speech recognition error', event.error)
            }

            recognition.onend = () => {
              // Automatically restart recognition if the meeting is still active
              if (socketRef.current) {
                try {
                  recognition.start()
                } catch (e) {
                  // ignore
                }
              }
            }

            recognition.start()
            // Store recognition instance in ref to stop it later
            mediaRecorderRef.current = recognition as any
            recordingIntervalRef.current = 1 // marker to indicate it's active
          } catch (err) {
            console.warn('Could not start SpeechRecognition for evaluation', err)
          }
        } else if (!SpeechRecognition) {
          console.warn('SpeechRecognition API not supported in this browser. Live transcript disabled.')
        }
      }
    })

    socket.on('evaluation:transcript', (payload: { text: string; timestamp: number; confidence?: number }) => {
      addTranscriptEntry({
        id: `${payload.timestamp}-${Math.random().toString(16).slice(2)}`,
        speaker: 'Trainer',
        text: payload.text,
        timestamp: payload.timestamp,
        confidence: payload.confidence,
      })
    })

    socket.on('evaluation:insight', (payload: { message: string; confidence?: number; timestamp?: number }) => {
      addInsight({
        id: `${payload.timestamp ?? Date.now()}-${Math.random().toString(16).slice(2)}`,
        type: 'observation',
        category: 'live',
        title: 'Visionix Insight',
        description: payload.message,
        confidence: payload.confidence ?? 0,
        timestamp: payload.timestamp ?? Date.now(),
      })
    })

    socket.on('evaluation:metrics', (payload: { metrics: any }) => {
      updateLiveData({
        currentConfidence: payload.metrics.confidence ?? 0,
        currentEngagement: payload.metrics.engagement ?? 0,
        currentPace: payload.metrics.pace ?? 0,
        currentCommunication: payload.metrics.communication ?? 0,
        currentBodyLanguage: payload.metrics.bodyLanguage ?? 0,
      })
    })

    socket.on('evaluation:chat_message', (payload: any) => {
      addChatMessage(payload)
    })

    socket.on('evaluation:ai_speech', (payload: { text: string }) => {
      if ('speechSynthesis' in window) {
        // Cancel any ongoing speech to avoid overlap
        window.speechSynthesis.cancel()
        const utterance = new SpeechSynthesisUtterance(payload.text)
        utterance.rate = 1.0
        utterance.pitch = 1.1
        // Try to find a good female/AI voice
        const voices = window.speechSynthesis.getVoices()
        const aiVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Zira'))
        if (aiVoice) utterance.voice = aiVoice
        window.speechSynthesis.speak(utterance)
      }
    })

    socket.on('evaluation:ai_state', (payload: { state: any }) => {
      setAiState(payload.state)
    })

    socket.on('evaluation:error', (data: { message: string }) => {
      setError(data.message)
    })

    socket.connect()
  }, [addParticipant, createPeerConnection, joinOptions, startSession, addTranscriptEntry, addInsight, updateLiveData, addChatMessage, setAiState, cleanupPeer])

  const setupLocalMedia = useCallback(async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      setLocalStream(stream)
      setMicMuted(false)
      setCameraOff(false)
      const session = await navigator.permissions?.query({ name: 'camera' as PermissionName }).catch(() => null)
      const mic = await navigator.permissions?.query({ name: 'microphone' as PermissionName }).catch(() => null)
      setPermissionState({
        camera: session?.state ?? 'unsupported',
        microphone: mic?.state ?? 'unsupported',
      })
    } catch (err) {
      setError('Camera and microphone access are required to join the meeting.')
    }
  }, [createAudioAnalyzer, setCameraOff, setLocalStream, setMicMuted])

  // Initialize media immediately so the preview works before joining
  useEffect(() => {
    if (!localStream) {
      void setupLocalMedia()
    }
  }, [localStream, setupLocalMedia])

  const startMeeting = useCallback(async () => {
    setIsLoading(true)
    try {
      if (!localStream) {
        await setupLocalMedia()
      }
      await initializeSocket()
      setIsMeetingStarted(true)
    } catch (err) {
      setError('Failed to start the meeting. Please refresh and try again.')
    } finally {
      setIsLoading(false)
    }
  }, [initializeSocket, localStream, setupLocalMedia])

  const leaveMeeting = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.emit('webrtc:leave', { sessionId: joinOptions.sessionId })
      socketRef.current.disconnect()
      socketRef.current = null
    }
    Object.keys(peerConnectionsRef.current).forEach((peerId) => cleanupPeer(peerId))
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current)
      recordingIntervalRef.current = null
    }
    if (mediaRecorderRef.current) {
      try {
        // @ts-ignore
        if (mediaRecorderRef.current.stop) mediaRecorderRef.current.stop()
      } catch (e) {}
      mediaRecorderRef.current = null
    }
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop())
    }
    if (localAudioAnalyzerRef.current) {
      cancelAnimationFrame(localAudioAnalyzerRef.current.raf)
      localAudioAnalyzerRef.current.audioContext.close().catch(() => {})
      localAudioAnalyzerRef.current = null
    }
    if (screenTrackRef.current) {
      screenTrackRef.current.stop()
      screenTrackRef.current = null
    }
    setIsMeetingStarted(false)
    resetMeeting()
  }, [cleanupPeer, joinOptions.sessionId, localStream, resetMeeting])

  const toggleMic = useCallback(() => {
    if (!localStream) return
    const nextMuted = !isMicMuted
    localStream.getAudioTracks().forEach((track) => {
      track.enabled = !nextMuted
    })
    setMicMuted(nextMuted)
  }, [isMicMuted, localStream, setMicMuted])

  const toggleCamera = useCallback(() => {
    if (!localStream) return
    const nextOff = !isCameraOff
    localStream.getVideoTracks().forEach((track) => {
      track.enabled = !nextOff
    })
    setCameraOff(nextOff)
  }, [isCameraOff, localStream, setCameraOff])

  const stopScreenShare = useCallback(async () => {
    if (!screenTrackRef.current || !localStream) return
    screenTrackRef.current.stop()

    const cameraTrack = cameraTrackRef.current
    if (!cameraTrack) return

    Object.values(peerConnectionsRef.current).forEach((pc) => {
      const sender = pc.getSenders().find((s) => s.track?.kind === 'video')
      if (sender) {
        sender.replaceTrack(cameraTrack).catch(() => {})
      }
    })

    const newStream = new MediaStream([cameraTrack, ...localStream.getAudioTracks()])
    setLocalStream(newStream)
    setScreenSharing(false)
    screenTrackRef.current = null
    cameraTrackRef.current = null
  }, [setScreenSharing, localStream, setLocalStream])

  const toggleScreenShare = useCallback(async () => {
    if (!localStream) return
    if (isScreenSharing) {
      await stopScreenShare()
      return
    }

    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false })
      const screenTrack = screenStream.getVideoTracks()[0]
      if (!screenTrack) return

      screenTrack.onended = () => {
        void stopScreenShare()
      }

      const cameraTrack = localStream.getVideoTracks()[0]
      if (cameraTrack) {
        cameraTrackRef.current = cameraTrack
      }

      Object.values(peerConnectionsRef.current).forEach((pc) => {
        const sender = pc.getSenders().find((s) => s.track?.kind === 'video')
        if (sender) {
          sender.replaceTrack(screenTrack).catch(() => {})
        }
      })

      const newStream = new MediaStream([screenTrack, ...localStream.getAudioTracks()])
      setLocalStream(newStream)
      
      screenTrackRef.current = screenTrack
      setScreenSharing(true)
    } catch (err) {
      console.warn('Screen share failed', err)
    }
  }, [isScreenSharing, localStream, stopScreenShare, setScreenSharing, setLocalStream])

  const sendMessage = useCallback((message: string) => {
    if (socketRef.current) {
      socketRef.current.emit('evaluation:chat_message', {
        sessionId: joinOptions.sessionId,
        message,
      })
    }
  }, [joinOptions.sessionId])

  useEffect(() => {
    leaveMeetingRef.current = leaveMeeting
  }, [leaveMeeting])

  useEffect(() => {
    return () => {
      leaveMeetingRef.current()
    }
  }, [])

  useEffect(() => {
    if (!localStream) return
    if (!localAudioAnalyzerRef.current) {
      const audioContext = new AudioContext()
      const source = audioContext.createMediaStreamSource(localStream)
      const analyser = audioContext.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser)
      const dataArray = new Uint8Array(analyser.frequencyBinCount)
      const tick = () => {
        analyser.getByteFrequencyData(dataArray)
        const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length
        setAudioLevel(Math.min(1, average / 150))
        requestAnimationFrame(tick)
      }
      const raf = requestAnimationFrame(tick)
      localAudioAnalyzerRef.current = { analyser, audioContext, raf }
    }
  }, [localStream, setAudioLevel])

  return {
    isLoading,
    error,
    sessionId: joinOptions.sessionId,
    localStream,
    participants,
    isMicMuted,
    isCameraOff,
    isScreenSharing,
    audioLevel,
    isMeetingStarted,
    startMeeting,
    leaveMeeting,
    toggleMic,
    toggleCamera,
    toggleScreenShare,
    sendMessage,
    permissionState,
  }
}
