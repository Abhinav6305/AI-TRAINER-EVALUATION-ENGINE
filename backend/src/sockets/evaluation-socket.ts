import { Server, Socket } from 'socket.io'
import { transcribeAudioChunk } from '../services/ai/whisperflow-service.js'
import { analyzeTranscriptSnippet } from '../services/ai/llm-service.js'
import { scoreRealtimeMetrics, generateRealtimeInsight } from '../services/ai/evaluation-engine.js'
import { SessionModel, TranscriptModel, MetricModel, InsightModel, TrainerModel } from '../models.js'
import { authService } from '../services/auth-service.js'

interface ConnectedClient {
  socket: Socket
  sessionId: string
  userId: string
  joinedAt: Date
}

const connectedClients = new Map<string, ConnectedClient>()
const sessionTranscripts = new Map<string, string[]>()
const sessionMetrics = new Map<string, any[]>()

const insightMessages = [
  'Trainer confidence decreased.',
  'Engagement dropping after minute 18.',
  'Excellent storytelling detected.',
  'Pacing slightly fast.',
  'Strong audience connection observed.',
  'Consider using more visual aids.',
  'Great use of pauses for emphasis.',
  'Try incorporating more interactive elements.',
  'Communication clarity is excellent.',
  'Emotional intelligence well demonstrated.'
]

export function registerEvaluationSocket(io: Server) {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token
    if (!token) {
      return next(new Error('Authentication required'))
    }

    try {
      const payload = authService.verifyAccessToken(token)
      socket.data.user = payload
      return next()
    } catch (error) {
      return next(new Error('Invalid authentication token'))
    }
  })

  io.on('connection', (socket: Socket) => {
    console.log(`Client connected: ${socket.id}`)

    socket.on('evaluation:join', async (data: { sessionId: string }) => {
      try {
        const { sessionId } = data
        const userPayload = socket.data.user as any
        const userId = userPayload?.sub

        const session = await SessionModel.findById(sessionId).populate('trainer').lean()
        if (!session) {
          socket.emit('evaluation:error', { message: 'Session not found' })
          return
        }

        if ((session.trainer as any)?.user !== userId && userPayload?.role !== 'admin') {
          socket.emit('evaluation:error', { message: 'Access denied for this session' })
          return
        }

        // Store client connection
        connectedClients.set(socket.id, {
          socket,
          sessionId,
          userId,
          joinedAt: new Date()
        })

        socket.join(sessionId)

        // Initialize session data if not exists
        if (!sessionTranscripts.has(sessionId)) {
          sessionTranscripts.set(sessionId, [])
        }
        if (!sessionMetrics.has(sessionId)) {
          sessionMetrics.set(sessionId, [])
        }

        console.log(`Client ${socket.id} joined evaluation session: ${sessionId}`)

        socket.emit('evaluation:joined', {
          sessionId,
          status: 'connected',
          message: 'Successfully joined evaluation session'
        })

        // Send welcome message and trigger AI voice
        setTimeout(() => {
          io.to(sessionId).emit('evaluation:ai_state', { state: 'speaking' })
          io.to(sessionId).emit('evaluation:ai_speech', {
            text: 'Welcome to Visionix AI Evaluation Engine. Your evaluation session is now ready. Please introduce yourself and begin your teaching session.',
            timestamp: Date.now()
          })
          io.to(sessionId).emit('evaluation:insight', {
            type: 'system',
            message: 'AI evaluation system activated. Real-time analysis beginning.',
            timestamp: Date.now()
          })
          
          setTimeout(() => {
            io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' })
          }, 6000)
        }, 1500)

        // WebRTC signaling helpers
        const peers = Array.from(io.sockets.adapter.rooms.get(sessionId) ?? []).filter((id) => id !== socket.id)
        socket.emit('webrtc:peers', { peerIds: peers })
        socket.to(sessionId).emit('webrtc:new-peer', {
          socketId: socket.id,
          userId,
        })

      } catch (error) {
        console.error('Join evaluation error:', error)
        socket.emit('evaluation:error', { message: 'Failed to join session' })
      }
    })

    socket.on('evaluation:audio_chunk', async (payload: {
      sessionId: string
      audioData: string // base64 encoded audio
      timestamp?: number
    }) => {
      try {
        const client = connectedClients.get(socket.id)
        if (!client || client.sessionId !== payload.sessionId) {
          socket.emit('evaluation:error', { message: 'Not authorized for this session' })
          return
        }

        const { sessionId, audioData, timestamp = Date.now() } = payload

        // Transcribe audio chunk
        const transcription = await transcribeAudioChunk(audioData)

        if (transcription.text && transcription.text.trim()) {
            const transcripts = sessionTranscripts.get(sessionId) || []
            transcripts.push(transcription.text)
            sessionTranscripts.set(sessionId, transcripts)

            try {
              await TranscriptModel.create({
                session: sessionId,
                speaker: 'trainer',
                text: transcription.text,
                confidence: transcription.confidence,
                timestamp
              })
            } catch (dbError) {
              console.warn('Failed to save transcript to DB, continuing evaluation:', dbError)
            }

            io.to(sessionId).emit('evaluation:ai_state', { state: 'thinking' })
            const analysis = await analyzeTranscriptSnippet(transcription.text)
            const metrics = scoreRealtimeMetrics(transcription.text, analysis)

            const sessionMetricsData = sessionMetrics.get(sessionId) || []
            sessionMetricsData.push({ ...metrics, timestamp })
            sessionMetrics.set(sessionId, sessionMetricsData)

            try {
              await MetricModel.create({
                session: sessionId,
                confidence: metrics.confidence,
                engagement: metrics.engagement,
                clarity: metrics.clarity,
                pace: metrics.pace,
                emotionalTone: metrics.emotionalTone,
                timestamp
              })
            } catch (dbError) {
              console.warn('Failed to save metric to DB:', dbError)
            }

            try {
              await InsightModel.create({
                session: sessionId,
                type: 'ai_analysis',
                message: analysis.recommendation || generateRealtimeInsight(metrics, transcription.text),
                summary: analysis.summary,
                confidence: analysis.confidence,
                sentiment: analysis.sentiment,
                timestamp
              })
            } catch (dbError) {
              console.warn('Failed to save insight to DB:', dbError)
            }
          // Trigger AI voice response if confidence is low or recommendation is strong
          if (analysis.confidence < 70 || (analysis.recommendation && transcripts.length % 3 === 0)) {
            const aiMessage = analysis.recommendation || generateRealtimeInsight(metrics, transcription.text)
            io.to(sessionId).emit('evaluation:ai_state', { state: 'speaking' })
            io.to(sessionId).emit('evaluation:ai_speech', {
              text: aiMessage,
              timestamp
            })
            setTimeout(() => {
              io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' })
            }, 4000)
          } else {
            io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' })
          }

          // Emit real-time updates (send to all in the session including sender)
          io.to(sessionId).emit('evaluation:transcript', {
            text: transcription.text,
            timestamp,
            confidence: transcription.confidence
          })

          io.to(sessionId).emit('evaluation:metrics', {
            metrics,
            timestamp
          })

          io.to(sessionId).emit('evaluation:insight', {
            type: 'ai_analysis',
            message: analysis.recommendation || generateRealtimeInsight(metrics, transcription.text),
            summary: analysis.summary,
            confidence: analysis.confidence,
            sentiment: analysis.sentiment,
            timestamp
          })

          // Periodic comprehensive analysis (every 10 chunks)
          if (transcripts.length % 10 === 0) {
            const recentTranscripts = transcripts.slice(-10).join(' ')
            const comprehensiveAnalysis = await analyzeTranscriptSnippet(recentTranscripts)

            io.to(sessionId).emit('evaluation:comprehensive_analysis', {
              analysis: comprehensiveAnalysis,
              transcriptCount: transcripts.length,
              timestamp
            })
          }
        }

      } catch (error) {
        console.error('Audio chunk processing error:', error)
        socket.emit('evaluation:error', {
          message: 'Failed to process audio chunk',
          details: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    })

    socket.on('evaluation:transcript_chunk', async (payload: {
      sessionId: string
      text: string
      timestamp?: number
    }) => {
      try {
        const client = connectedClients.get(socket.id)
        if (!client || client.sessionId !== payload.sessionId) return

        const { sessionId, text, timestamp = Date.now() } = payload

        if (text && text.trim()) {
            const transcripts = sessionTranscripts.get(sessionId) || []
            transcripts.push(text)
            sessionTranscripts.set(sessionId, transcripts)

            try {
              await TranscriptModel.create({
                session: sessionId,
                speaker: 'trainer',
                text,
                confidence: 0.95,
                timestamp
              })
            } catch (dbError) {
              console.warn('Failed to save transcript to DB:', dbError)
            }

            io.to(sessionId).emit('evaluation:transcript', { text, timestamp, confidence: 0.95 })
            io.to(sessionId).emit('evaluation:ai_state', { state: 'thinking' })
            const analysis = await analyzeTranscriptSnippet(text)
            const metrics = scoreRealtimeMetrics(text, analysis)

            const sessionMetricsData = sessionMetrics.get(sessionId) || []
            sessionMetricsData.push({ ...metrics, timestamp })
            sessionMetrics.set(sessionId, sessionMetricsData)

            try {
              await MetricModel.create({
                session: sessionId,
                confidence: metrics.confidence,
                engagement: metrics.engagement,
                clarity: metrics.clarity,
                pace: metrics.pace,
                emotionalTone: metrics.emotionalTone,
                timestamp
              })
            } catch (dbError) {
              console.warn('Failed to save metric to DB:', dbError)
            }

            try {
              await InsightModel.create({
                session: sessionId,
                type: 'ai_analysis',
                message: analysis.recommendation || generateRealtimeInsight(metrics, text),
                summary: analysis.summary,
                confidence: analysis.confidence,
                sentiment: analysis.sentiment,
                timestamp
              })
            } catch (dbError) {
              console.warn('Failed to save insight to DB:', dbError)
            }
          // Emit metrics and insights
          io.to(sessionId).emit('evaluation:metrics', { metrics, timestamp })
          io.to(sessionId).emit('evaluation:insight', {
            type: 'ai_analysis',
            message: analysis.recommendation || generateRealtimeInsight(metrics, text),
            summary: analysis.summary,
            confidence: analysis.confidence,
            sentiment: analysis.sentiment,
            timestamp
          })

          // Trigger AI voice response if needed
          if (analysis.confidence < 70 || (analysis.recommendation && transcripts.length % 3 === 0)) {
            const aiMessage = analysis.recommendation || generateRealtimeInsight(metrics, text)
            io.to(sessionId).emit('evaluation:ai_state', { state: 'speaking' })
            io.to(sessionId).emit('evaluation:ai_speech', { text: aiMessage, timestamp })
            setTimeout(() => { io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' }) }, 4000)
          } else {
            io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' })
          }

          // Periodic comprehensive analysis
          if (transcripts.length % 10 === 0) {
            const recentTranscripts = transcripts.slice(-10).join(' ')
            const comprehensiveAnalysis = await analyzeTranscriptSnippet(recentTranscripts)
            io.to(sessionId).emit('evaluation:comprehensive_analysis', {
              analysis: comprehensiveAnalysis,
              transcriptCount: transcripts.length,
              timestamp
            })
          }
        }
      } catch (error) {
        console.error('Transcript chunk processing error:', error)
      }
    })

    socket.on('evaluation:chat_message', async (payload: { sessionId: string; message: string; timestamp?: number }) => {
      const client = connectedClients.get(socket.id)
      if (!client || client.sessionId !== payload.sessionId) return

      const { sessionId, message, timestamp = Date.now() } = payload

      // Broadcast user message
      io.to(sessionId).emit('evaluation:chat_message', {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        sender: 'user',
        name: 'You',
        message,
        timestamp
      })

      // Generate AI Host response
      io.to(sessionId).emit('evaluation:ai_state', { state: 'thinking' })
      try {
        const analysis = await analyzeTranscriptSnippet(message)
        const responseText = analysis.recommendation || 'Please continue with your presentation. I am evaluating your delivery.'
        
        io.to(sessionId).emit('evaluation:chat_message', {
          id: `${Date.now() + 1}-${Math.random().toString(16).slice(2)}`,
          sender: 'ai',
          name: 'AI Host',
          message: responseText,
          timestamp: Date.now() + 1000
        })

        io.to(sessionId).emit('evaluation:ai_state', { state: 'speaking' })
        io.to(sessionId).emit('evaluation:ai_speech', { text: responseText, timestamp: Date.now() })
        
        setTimeout(() => {
          io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' })
        }, 3000)
      } catch (e) {
        const fallbackText = 'I am here. How can I help you with your presentation?'
        io.to(sessionId).emit('evaluation:chat_message', {
          id: `${Date.now() + 1}-${Math.random().toString(16).slice(2)}`,
          sender: 'ai',
          name: 'AI Host',
          message: fallbackText,
          timestamp: Date.now() + 1000
        })
        io.to(sessionId).emit('evaluation:ai_state', { state: 'speaking' })
        io.to(sessionId).emit('evaluation:ai_speech', { text: fallbackText, timestamp: Date.now() })
        setTimeout(() => { io.to(sessionId).emit('evaluation:ai_state', { state: 'listening' }) }, 3000)
      }
    })

    socket.on('webrtc:join', (data: { sessionId: string; userId?: string; name?: string; avatar?: string }) => {
      const { sessionId, userId, name, avatar } = data
      socket.join(sessionId)

      connectedClients.set(socket.id, {
        socket,
        sessionId,
        userId: userId || socket.id,
        joinedAt: new Date()
      })

      const peers = Array.from(io.sockets.adapter.rooms.get(sessionId) ?? []).filter((id) => id !== socket.id)
      socket.emit('webrtc:peers', { peerIds: peers })
      socket.to(sessionId).emit('webrtc:new-peer', {
        socketId: socket.id,
        userId,
        name,
        avatar,
      })
    })

    socket.on('webrtc:offer', (payload: { target: string; sdp: RTCSessionDescriptionInit; sessionId: string; userId?: string }) => {
      socket.to(payload.target).emit('webrtc:offer', {
        from: socket.id,
        sdp: payload.sdp,
      })
    })

    socket.on('webrtc:answer', (payload: { target: string; sdp: RTCSessionDescriptionInit }) => {
      socket.to(payload.target).emit('webrtc:answer', {
        from: socket.id,
        sdp: payload.sdp,
      })
    })

    socket.on('webrtc:ice-candidate', (payload: { target: string; candidate: RTCIceCandidateInit }) => {
      socket.to(payload.target).emit('webrtc:ice-candidate', {
        from: socket.id,
        candidate: payload.candidate,
      })
    })

    socket.on('webrtc:leave', (data: { sessionId: string }) => {
      const { sessionId } = data
      socket.leave(sessionId)
      socket.to(sessionId).emit('webrtc:peer-left', { socketId: socket.id })
      connectedClients.delete(socket.id)
    })

    socket.on('evaluation:heartbeat', (data: { sessionId: string }) => {
      const client = connectedClients.get(socket.id)
      if (client && client.sessionId === data.sessionId) {
        // Send periodic random insights to keep the session alive
        if (Math.random() < 0.3) { // 30% chance
          const randomInsight = insightMessages[Math.floor(Math.random() * insightMessages.length)]
          io.to(data.sessionId).emit('evaluation:insight', {
            type: 'periodic',
            message: randomInsight,
            timestamp: Date.now()
          })
        }
      }
    })

    socket.on('evaluation:request_metrics', (data: { sessionId: string }) => {
      const client = connectedClients.get(socket.id)
      if (client && client.sessionId === data.sessionId) {
        const metrics = sessionMetrics.get(data.sessionId) || []
        const transcripts = sessionTranscripts.get(data.sessionId) || []

        socket.emit('evaluation:session_summary', {
          metrics,
          transcriptCount: transcripts.length,
          sessionDuration: Date.now() - client.joinedAt.getTime(),
          timestamp: Date.now()
        })
      }
    })

    socket.on('evaluation:leave', (data: { sessionId: string }) => {
      const client = connectedClients.get(socket.id)
      if (client && client.sessionId === data.sessionId) {
        socket.leave(data.sessionId)
        connectedClients.delete(socket.id)

        console.log(`Client ${socket.id} left evaluation session: ${data.sessionId}`)
      }
    })

    socket.on('disconnect', () => {
      const client = connectedClients.get(socket.id)
      if (client) {
        console.log(`Client ${socket.id} disconnected from session: ${client.sessionId}`)
        socket.to(client.sessionId).emit('webrtc:peer-left', { socketId: socket.id })
        connectedClients.delete(socket.id)

        // Clean up session data if no clients remain
        const remainingClients = Array.from(connectedClients.values())
          .filter(c => c.sessionId === client.sessionId)

        if (remainingClients.length === 0) {
          // Optional: Clean up session data after some time
          setTimeout(() => {
            sessionTranscripts.delete(client.sessionId)
            sessionMetrics.delete(client.sessionId)
          }, 300000) // 5 minutes
        }
      }
    })
  })
}

// Utility functions for session management
export function getSessionClients(sessionId: string): ConnectedClient[] {
  return Array.from(connectedClients.values())
    .filter(client => client.sessionId === sessionId)
}

export function getSessionData(sessionId: string) {
  return {
    transcripts: sessionTranscripts.get(sessionId) || [],
    metrics: sessionMetrics.get(sessionId) || [],
    clientCount: getSessionClients(sessionId).length
  }
}
