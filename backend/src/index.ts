import http from 'node:http'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { Server } from 'socket.io'
import { authRouter } from './routes/auth-routes.js'
import { evaluationRouter } from './routes/evaluation-routes.js'
import { reportRouter } from './routes/report-routes.js'
import { registerEvaluationSocket } from './sockets/evaluation-socket.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(helmet())
app.use(express.json({ limit: '5mb' }))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'aura-backend' })
})

app.use('/api/auth', authRouter)
app.use('/api/evaluations', evaluationRouter)
app.use('/api/reports', reportRouter)

const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: '*' },
})

registerEvaluationSocket(io)

const port = Number(process.env.PORT ?? 4000)
server.listen(port, () => {
  console.log(`AURA backend running on port ${port}`)
})
