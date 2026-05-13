import { create } from 'zustand'
import type { MeetingParticipant } from '@/types'

interface MeetingStore {
  localStream: MediaStream | null
  isMicMuted: boolean
  isCameraOff: boolean
  isScreenSharing: boolean
  audioLevel: number
  activeSpeakerId: string | null
  participants: MeetingParticipant[]
  setLocalStream: (stream: MediaStream | null) => void
  setMicMuted: (muted: boolean) => void
  setCameraOff: (off: boolean) => void
  setScreenSharing: (sharing: boolean) => void
  setAudioLevel: (level: number) => void
  setActiveSpeakerId: (id: string | null) => void
  addParticipant: (participant: MeetingParticipant) => void
  updateParticipant: (socketId: string, updates: Partial<MeetingParticipant>) => void
  removeParticipant: (socketId: string) => void
  resetMeeting: () => void
}

export const useMeetingStore = create<MeetingStore>((set) => ({
  localStream: null,
  isMicMuted: false,
  isCameraOff: false,
  isScreenSharing: false,
  audioLevel: 0,
  activeSpeakerId: null,
  participants: [],
  setLocalStream: (stream) => set({ localStream: stream }),
  setMicMuted: (muted) => set({ isMicMuted: muted }),
  setCameraOff: (off) => set({ isCameraOff: off }),
  setScreenSharing: (sharing) => set({ isScreenSharing: sharing }),
  setAudioLevel: (level) => set({ audioLevel: level }),
  setActiveSpeakerId: (id) => set({ activeSpeakerId: id }),
  addParticipant: (participant) =>
    set((state) => ({
      participants: state.participants.filter((p) => p.socketId !== participant.socketId).concat(participant),
    })),
  updateParticipant: (socketId, updates) =>
    set((state) => ({
      participants: state.participants.map((participant) =>
        participant.socketId === socketId ? { ...participant, ...updates } : participant
      ),
    })),
  removeParticipant: (socketId) =>
    set((state) => ({
      participants: state.participants.filter((participant) => participant.socketId !== socketId),
    })),
  resetMeeting: () =>
    set({
      localStream: null,
      isMicMuted: false,
      isCameraOff: false,
      isScreenSharing: false,
      audioLevel: 0,
      activeSpeakerId: null,
      participants: [],
    }),
}))
