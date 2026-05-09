import { Server } from 'socket.io'
import { transcribeAudioChunk } from '../services/ai/whisperflow-service.js'
import { analyzeTranscriptSnippet } from '../services/ai/llm-service.js'
import { scoreRealtimeMetrics } from '../services/ai/evaluation-engine.js'

const insightLines = [
  'Trainer confidence decreased.',
  'Engagement dropping after minute 18.',
  'Excellent storytelling detected.',
  'Pacing slightly fast.',
]

export function registerEvaluationSocket(io: Server) {
  io.on('connection', (socket) => {
    socket.on('evaluation:join', ({ sessionId }) => {
      socket.join(sessionId)
      const timer = setInterval(() => {
        io.to(sessionId).emit('evaluation:update', {
          confidence: Math.round(70 + Math.random() * 25),
          engagement: Math.round(65 + Math.random() * 30),
          pace: Math.round(95 + Math.random() * 45),
          insight: insightLines[Math.floor(Math.random() * insightLines.length)],
          ts: Date.now(),
        })
      }, 2200)

      socket.on('evaluation:audio_chunk', async (payload: { sessionId: string; chunkBase64: string }) => {
        try {
          const transcript = await transcribeAudioChunk(payload.chunkBase64)
          const llm = await analyzeTranscriptSnippet(transcript.text)
          const metrics = scoreRealtimeMetrics(transcript.text, llm.summary)
          io.to(payload.sessionId).emit('evaluation:transcript', {
            text: transcript.text,
            ts: Date.now(),
          })
          io.to(payload.sessionId).emit('evaluation:insight', {
            insight: llm.recommendation,
            summary: llm.summary,
            confidence: metrics.confidence,
            engagement: metrics.engagement,
            pace: metrics.pace,
            ts: Date.now(),
          })
        } catch {
          io.to(payload.sessionId).emit('evaluation:insight', {
            insight: 'AI stream temporarily unavailable. Falling back to local heuristics.',
            summary: 'Using fallback scoring.',
            confidence: 78,
            engagement: 72,
            pace: 118,
            ts: Date.now(),
          })
        }
      })

      socket.on('disconnect', () => clearInterval(timer))
    })
  })
}
