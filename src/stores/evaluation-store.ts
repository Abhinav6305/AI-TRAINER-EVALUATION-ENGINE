import { create } from 'zustand'
import type { LiveEvaluationData, TranscriptEntry, AIInsight, ChatMessage } from '@/types'

interface EvaluationStore {
  isLive: boolean
  sessionId: string | null
  liveData: LiveEvaluationData | null
  mediaStream: MediaStream | null
  isVideoEnabled: boolean
  isAudioEnabled: boolean
  isScreenSharing: boolean
  isRecording: boolean
  aiState: 'waiting' | 'listening' | 'thinking' | 'speaking' | 'evaluating'

  // Actions
  startSession: (sessionId: string) => void
  endSession: () => void
  updateLiveData: (data: Partial<LiveEvaluationData>) => void
  addTranscriptEntry: (entry: TranscriptEntry) => void
  addInsight: (insight: AIInsight) => void
  addChatMessage: (message: ChatMessage) => void
  setMediaStream: (stream: MediaStream | null) => void
  toggleVideo: () => void
  toggleAudio: () => void
  toggleScreenShare: () => void
  toggleRecording: () => void
  setAiState: (state: 'waiting' | 'listening' | 'thinking' | 'speaking' | 'evaluating') => void
  reset: () => void
}

const initialLiveData: LiveEvaluationData = {
  sessionId: '',
  currentConfidence: 75,
  currentEngagement: 80,
  currentPace: 120,
  currentCommunication: 85,
  currentBodyLanguage: 70,
  currentEmotion: 'focused',
  voiceMetrics: {
    volume: 70,
    clarity: 85,
    pace: 120,
    frequency: [],
  },
  realtimeTranscript: [],
  realtimeInsights: [],
  chatMessages: [],
}

export const useEvaluationStore = create<EvaluationStore>((set, get) => ({
  isLive: false,
  sessionId: null,
  liveData: null,
  mediaStream: null,
  isVideoEnabled: true,
  isAudioEnabled: true,
  isScreenSharing: false,
  isRecording: false,
  aiState: 'waiting',

  startSession: (sessionId) =>
    set({
      isLive: true,
      sessionId,
      liveData: { ...initialLiveData, sessionId },
    }),

  endSession: () => {
    const { mediaStream } = get()
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop())
    }
    set({
      isLive: false,
      sessionId: null,
      liveData: null,
      mediaStream: null,
      isScreenSharing: false,
      isRecording: false,
      aiState: 'waiting',
    })
  },

  updateLiveData: (data) =>
    set((state) => ({
      liveData: state.liveData ? { ...state.liveData, ...data } : null,
    })),

  addTranscriptEntry: (entry) =>
    set((state) => ({
      liveData: state.liveData
        ? {
            ...state.liveData,
            realtimeTranscript: [...state.liveData.realtimeTranscript, entry],
          }
        : null,
    })),

  addInsight: (insight) =>
    set((state) => ({
      liveData: state.liveData
        ? {
            ...state.liveData,
            realtimeInsights: [...state.liveData.realtimeInsights, insight],
          }
        : null,
    })),

  addChatMessage: (message) =>
    set((state) => ({
      liveData: state.liveData
        ? {
            ...state.liveData,
            chatMessages: [...state.liveData.chatMessages, message],
          }
        : null,
    })),

  setMediaStream: (stream) => set({ mediaStream: stream }),

  toggleVideo: () =>
    set((state) => {
      if (state.mediaStream) {
        state.mediaStream.getVideoTracks().forEach((track) => {
          track.enabled = !state.isVideoEnabled
        })
      }
      return { isVideoEnabled: !state.isVideoEnabled }
    }),

  toggleAudio: () =>
    set((state) => {
      if (state.mediaStream) {
        state.mediaStream.getAudioTracks().forEach((track) => {
          track.enabled = !state.isAudioEnabled
        })
      }
      return { isAudioEnabled: !state.isAudioEnabled }
    }),

  toggleScreenShare: () =>
    set((state) => ({ isScreenSharing: !state.isScreenSharing })),

  toggleRecording: () =>
    set((state) => ({ isRecording: !state.isRecording })),

  setAiState: (aiState) => set({ aiState }),

  reset: () =>
    set({
      isLive: false,
      sessionId: null,
      liveData: null,
      mediaStream: null,
      isVideoEnabled: true,
      isAudioEnabled: true,
      isScreenSharing: false,
      isRecording: false,
      aiState: 'waiting',
    }),
}))
