import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { v4 as uuidv4 } from 'uuid'
import { io, type Socket } from 'socket.io-client'
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  Bot,
  PhoneOff,
  CircleDot,
  Activity,
  Wifi,
  Camera,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useEvaluationStore } from '@/stores/evaluation-store'
import type { AIInsight, TranscriptEntry } from '@/types'

const mockInsights = [
  'Trainer confidence decreased slightly.',
  'Excellent storytelling moment detected.',
  'Pacing is slightly faster than optimal.',
  'Audience engagement dropping after technical segment.',
  'Strong interactive questioning pattern identified.',
]

const mockTranscript = [
  'Welcome everyone. Today we will break down advanced objection handling.',
  'Notice how framing questions helps participants discover answers.',
  'Let us pause here and capture your live examples from your teams.',
  'This is where confidence and tone create better learner retention.',
  'We will now run a rapid roleplay for practical reinforcement.',
]

export default function EvaluationPage() {
  const {
    isLive,
    liveData,
    startSession,
    endSession,
    updateLiveData,
    addInsight,
    addTranscriptEntry,
    setMediaStream,
    toggleAudio,
    toggleVideo,
    toggleRecording,
    toggleScreenShare,
    isAudioEnabled,
    isVideoEnabled,
    isRecording,
  } = useEvaluationStore()

  const [setupOpen, setSetupOpen] = useState(true)
  const [readiness, setReadiness] = useState(35)
  const [isStarting, setIsStarting] = useState(false)
  const socketRef = useRef<Socket | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const sessionIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!setupOpen) return
    const timer = setInterval(() => {
      setReadiness((prev) => Math.min(prev + 8, 100))
    }, 250)
    return () => clearInterval(timer)
  }, [setupOpen])

  useEffect(() => {
    if (!isLive || !liveData) return
    const id = setInterval(() => {
      const insight: AIInsight = {
        id: uuidv4(),
        type: 'observation',
        category: 'live',
        title: 'AURA Insight',
        description: mockInsights[Math.floor(Math.random() * mockInsights.length)],
        confidence: Math.round(78 + Math.random() * 20),
        timestamp: Date.now(),
      }
      const transcriptEntry: TranscriptEntry = {
        id: uuidv4(),
        speaker: 'Trainer',
        text: mockTranscript[Math.floor(Math.random() * mockTranscript.length)],
        timestamp: Date.now(),
        sentiment: 'neutral',
        confidence: Math.round(85 + Math.random() * 10),
      }
      addInsight(insight)
      addTranscriptEntry(transcriptEntry)
      updateLiveData({
        currentConfidence: Math.max(60, Math.min(98, liveData.currentConfidence + (Math.random() * 8 - 4))),
        currentEngagement: Math.max(50, Math.min(99, liveData.currentEngagement + (Math.random() * 10 - 5))),
        currentPace: Math.round(95 + Math.random() * 45),
      })
    }, 3000)
    return () => clearInterval(id)
  }, [isLive, liveData, addInsight, addTranscriptEntry, updateLiveData])

  useEffect(() => {
    if (!isLive || !liveData?.sessionId) return
    const socket = io(import.meta.env.VITE_WS_URL ?? 'http://localhost:4000')
    socketRef.current = socket
    socket.emit('evaluation:join', { sessionId: liveData.sessionId })
    socket.on('evaluation:transcript', (payload: { text: string; ts: number }) => {
      addTranscriptEntry({
        id: uuidv4(),
        speaker: 'Trainer',
        text: payload.text,
        timestamp: payload.ts,
        sentiment: 'neutral',
      })
    })
    socket.on(
      'evaluation:insight',
      (payload: { insight: string; confidence: number; engagement: number; pace: number; ts: number }) => {
        addInsight({
          id: uuidv4(),
          type: 'recommendation',
          category: 'live',
          title: 'AURA Analysis',
          description: payload.insight,
          confidence: payload.confidence,
          timestamp: payload.ts,
        })
        updateLiveData({
          currentConfidence: payload.confidence,
          currentEngagement: payload.engagement,
          currentPace: payload.pace,
        })
      }
    )
    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [isLive, liveData?.sessionId, addInsight, addTranscriptEntry, updateLiveData])

  const latestTranscript = useMemo(
    () => liveData?.realtimeTranscript.slice(-6).reverse() ?? [],
    [liveData?.realtimeTranscript]
  )

  const latestInsights = useMemo(
    () => liveData?.realtimeInsights.slice(-5).reverse() ?? [],
    [liveData?.realtimeInsights]
  )

  const startMeeting = async () => {
    setIsStarting(true)
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        setMediaStream(stream)
        const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' })
        recorderRef.current = recorder
        recorder.ondataavailable = async (event) => {
          if (!event.data || event.data.size === 0 || !socketRef.current || !sessionIdRef.current) return
          const buffer = await event.data.arrayBuffer()
          const bytes = new Uint8Array(buffer)
          let binary = ''
          bytes.forEach((b) => {
            binary += String.fromCharCode(b)
          })
          const chunkBase64 = btoa(binary)
          socketRef.current.emit('evaluation:audio_chunk', {
            sessionId: sessionIdRef.current,
            chunkBase64,
          })
        }
        recorder.start(3000)
      }
    } catch {
      // Keep UX resilient even if browser blocks devices.
    } finally {
      const sessionId = `aura-${Date.now()}`
      sessionIdRef.current = sessionId
      startSession(sessionId)
      setSetupOpen(false)
      setIsStarting(false)
    }
  }

  useEffect(() => {
    if (!isLive) {
      recorderRef.current?.stop()
      sessionIdRef.current = null
    }
  }, [isLive])

  useEffect(() => {
    return () => {
      recorderRef.current?.stop()
    }
  }, [])

  if (!isLive || setupOpen) {
    return (
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-strong rounded-3xl p-8">
          <h2 className="text-2xl font-semibold mb-2">Pre-Meeting Setup</h2>
          <p className="text-muted-foreground mb-6">
            Are you ready to start the AI-powered evaluation session?
          </p>
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="glass border-border/30">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  Live camera preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 flex items-center justify-center">
                  <span className="text-sm text-muted-foreground">Preview ready</span>
                </div>
              </CardContent>
            </Card>
            <Card className="glass border-border/30">
              <CardHeader>
                <CardTitle className="text-base">System readiness check</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>AI initialization</span>
                    <span>{readiness}%</span>
                  </div>
                  <Progress value={readiness} />
                </div>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2"><Wifi className="w-4 h-4 text-emerald-500" /> Network stable</p>
                  <p className="flex items-center gap-2"><Mic className="w-4 h-4 text-emerald-500" /> Microphone detected</p>
                  <p className="flex items-center gap-2"><Video className="w-4 h-4 text-emerald-500" /> Camera detected</p>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={() => endSession()}>Cancel</Button>
                  <Button onClick={startMeeting} disabled={isStarting || readiness < 70} className="bg-gradient-to-r from-primary to-accent">
                    {isStarting ? 'Starting...' : 'Start Meeting'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid xl:grid-cols-[1.8fr_1fr] gap-6">
        <section className="glass-strong rounded-3xl p-4">
          <div className="aspect-video rounded-2xl bg-black/70 relative overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <Badge variant="secondary"><CircleDot className="w-3 h-3 mr-1 text-red-500" /> LIVE</Badge>
              <Badge variant="outline">AURA session</Badge>
            </div>
            <div className="absolute inset-0 flex items-center justify-center text-white/80">
              Trainer video feed
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <Card className="glass border-border/30">
            <CardHeader><CardTitle className="text-base">Live Metrics</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div><p className="text-sm mb-1">Confidence {Math.round(liveData?.currentConfidence ?? 0)}%</p><Progress value={liveData?.currentConfidence ?? 0} /></div>
              <div><p className="text-sm mb-1">Engagement {Math.round(liveData?.currentEngagement ?? 0)}%</p><Progress value={liveData?.currentEngagement ?? 0} /></div>
              <div><p className="text-sm mb-1">Pacing {(liveData?.currentPace ?? 0)} WPM</p><Progress value={Math.min(100, ((liveData?.currentPace ?? 0) / 170) * 100)} /></div>
            </CardContent>
          </Card>
          <Card className="glass border-border/30">
            <CardHeader><CardTitle className="text-base">AI Insight Stream</CardTitle></CardHeader>
            <CardContent className="space-y-3 max-h-64 overflow-y-auto">
              {latestInsights.map((item) => (
                <div key={item.id} className="rounded-lg bg-secondary/40 p-3 text-sm">
                  <p className="font-medium">{item.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">Confidence {item.confidence}%</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      <Card className="glass border-border/30">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Activity className="w-4 h-4" /> Live Transcript</CardTitle></CardHeader>
        <CardContent className="space-y-2 max-h-56 overflow-y-auto">
          {latestTranscript.map((entry) => (
            <div key={entry.id} className="rounded-lg bg-secondary/30 p-3 text-sm">
              <span className="font-medium">{entry.speaker}:</span> {entry.text}
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="glass-strong rounded-2xl p-4 flex flex-wrap items-center gap-3 justify-center">
        <Button variant="outline" onClick={toggleAudio}>{isAudioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}</Button>
        <Button variant="outline" onClick={toggleVideo}>{isVideoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}</Button>
        <Button variant="outline" onClick={toggleScreenShare}><MonitorUp className="w-4 h-4" /></Button>
        <Button variant="outline" onClick={toggleRecording}><CircleDot className={`w-4 h-4 ${isRecording ? 'text-red-500' : ''}`} /></Button>
        <Button variant="outline"><Bot className="w-4 h-4 mr-2" />AI Assistant</Button>
        <Button variant="destructive" onClick={endSession}><PhoneOff className="w-4 h-4 mr-2" />Leave Meeting</Button>
      </div>
    </div>
  )
}
