// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'manager' | 'trainer' | 'viewer'
  organization?: string
  createdAt: string
  updatedAt: string
}

// Trainer types
export interface Trainer {
  id: string
  userId: string
  name: string
  email: string
  avatar?: string
  department?: string
  specialization?: string[]
  totalSessions: number
  averageScore: number
  rank: number
  createdAt: string
}

export interface TrainerDNA {
  trainerId: string
  clarity: number
  empathy: number
  communication: number
  pacing: number
  confidence: number
  interaction: number
  adaptability: number
  engagement: number
  knowledgeDepth: number
  lastUpdated: string
}

// Session types
export interface Session {
  id: string
  trainerId: string
  trainerName: string
  title: string
  description?: string
  scheduledAt: string
  startedAt?: string
  endedAt?: string
  duration?: number
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
  participants: number
  recordingUrl?: string
  createdAt: string
}

// Evaluation types
export interface Evaluation {
  id: string
  sessionId: string
  trainerId: string
  overallScore: number
  clarityScore: number
  engagementScore: number
  confidenceScore: number
  paceScore: number
  emotionScore: number
  aiInsights: AIInsight[]
  transcript: TranscriptEntry[]
  timeline: TimelineEvent[]
  createdAt: string
}

export interface AIInsight {
  id: string
  type: 'strength' | 'improvement' | 'observation' | 'recommendation'
  category: string
  title: string
  description: string
  confidence: number
  timestamp?: number
}

export interface TranscriptEntry {
  id: string
  speaker: string
  text: string
  timestamp: number
  sentiment?: 'positive' | 'neutral' | 'negative'
  confidence?: number
}

export interface TimelineEvent {
  id: string
  type: 'engagement_peak' | 'engagement_drop' | 'question' | 'interaction' | 'topic_change'
  timestamp: number
  description: string
  score?: number
}

export interface ChatMessage {
  id: string
  sender: 'user' | 'ai'
  name: string
  message: string
  timestamp: number
}

// Real-time evaluation data
export interface LiveEvaluationData {
  sessionId: string
  currentConfidence: number
  currentEngagement: number
  currentPace: number
  currentCommunication: number
  currentBodyLanguage: number
  currentEmotion: 'excited' | 'calm' | 'focused' | 'uncertain' | 'neutral'
  voiceMetrics: VoiceMetrics
  realtimeTranscript: TranscriptEntry[]
  realtimeInsights: AIInsight[]
  chatMessages: ChatMessage[]
}

export interface VoiceMetrics {
  volume: number
  clarity: number
  pace: number // words per minute
  frequency: number[]
}

// Report types
export interface Report {
  id: string
  evaluationId: string
  sessionId: string
  trainerId: string
  trainerName: string
  sessionTitle: string
  generatedAt: string
  summary: string
  overallScore: number
  strengths: string[]
  improvements: string[]
  recommendations: string[]
  detailedAnalysis: DetailedAnalysis
  downloadUrl?: string
}

export interface DetailedAnalysis {
  speechAnalysis: {
    averagePace: number
    clarityScore: number
    fillerWords: number
    vocabularyRichness: number
  }
  engagementAnalysis: {
    averageEngagement: number
    peakMoments: TimelineEvent[]
    dropMoments: TimelineEvent[]
  }
  emotionalAnalysis: {
    dominantEmotion: string
    emotionDistribution: Record<string, number>
    confidenceOverTime: number[]
  }
}

// Notification types
export interface Notification {
  id: string
  userId: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  read: boolean
  actionUrl?: string
  createdAt: string
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

// Auth types
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials extends LoginCredentials {
  name: string
  organization?: string
}

// WebSocket event types
export interface WSEvent {
  type: string
  payload: unknown
  timestamp: number
}

export interface EvaluationWSEvent extends WSEvent {
  type: 'evaluation_update' | 'transcript_update' | 'insight_generated' | 'session_ended'
  payload: Partial<LiveEvaluationData>
}

export interface MeetingParticipant {
  socketId: string
  userId?: string
  name?: string
  avatar?: string
  stream: MediaStream
  isSpeaking?: boolean
  isScreenShare?: boolean
}
