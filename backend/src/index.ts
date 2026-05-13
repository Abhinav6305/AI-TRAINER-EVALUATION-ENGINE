import http from 'node:http'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import passport from 'passport'
import rateLimit from 'express-rate-limit'
import { Server } from 'socket.io'
import { authRouter } from './routes/auth-routes.js'
import { evaluationRouter } from './routes/evaluation-routes.js'
import { reportRouter } from './routes/report-routes.js'
import { dashboardRouter } from './routes/dashboard-routes.js'
import { transcriptRouter } from './routes/transcript-routes.js'
import { analyticsRouter } from './routes/analytics-routes.js'
import { registerEvaluationSocket } from './sockets/evaluation-socket.js'
import { connectDB, healthCheck, close } from './services/database.js'

dotenv.config()

const app = express()

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}))

// CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})
app.use('/api/', limiter)

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Passport initialization
app.use(passport.initialize())

// Health check endpoint
app.get('/health', async (_req, res) => {
  try {
    const dbHealth = await healthCheck()
    res.json({
      status: 'ok',
      service: 'aura-backend',
      database: dbHealth ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    res.status(500).json({
      status: 'error',
      service: 'aura-backend',
      database: 'error',
      timestamp: new Date().toISOString()
    })
  }
})

// API routes
app.use('/api/auth', authRouter)
app.use('/api/session', evaluationRouter)
app.use('/api/evaluations', evaluationRouter)
app.use('/api/reports', reportRouter)
app.use('/api/dashboard', dashboardRouter)
app.use('/api/transcripts', transcriptRouter)
app.use('/api/analytics', analyticsRouter)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handling middleware
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Express error:', error)

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: 'Validation failed', details: error.message })
  }

  if (error.name === 'UnauthorizedError') {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  res.status(500).json({ error: 'Internal server error' })
})

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  },
  transports: ['websocket', 'polling']
})

// Register WebSocket handlers
registerEvaluationSocket(io)

const port = Number(process.env.PORT ?? 3000)

async function startServer() {
  try {
    await connectDB()
    const dbHealth = await healthCheck()
    if (!dbHealth) {
      console.error('Database connection failed. Please check your MongoDB configuration.')
      process.exit(1)
    }

    server.listen(port, () => {
      console.log(`🚀 AURA AI Trainer Evaluation Platform Backend`)
      console.log(`📍 Server running on port ${port}`)
      console.log(`🌐 CORS origin: ${process.env.CORS_ORIGIN || 'http://localhost:3000'}`)
      console.log(`🗄️  MongoDB: Connected`)
      console.log(`🔐 JWT: ${process.env.JWT_SECRET ? 'Configured' : 'Missing'}`)
      console.log(`🎯 Ready for AI-powered evaluations!`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully')
  await db.close()
  server.close(() => {
    console.log('Server closed')
    process.exit(0)
  })
})

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully')
  await db.close()
  server.close(() => {
    console.log('Server closed')
    process.exit(0)
  })
})
