import { Router } from 'express'

export const evaluationRouter = Router()

evaluationRouter.post('/start', (_req, res) => {
  return res.status(201).json({
    sessionId: `sess-${Date.now()}`,
    wsChannel: 'evaluation:live',
    startedAt: new Date().toISOString(),
  })
})

evaluationRouter.get('/history', (_req, res) => {
  return res.json({
    items: [
      { id: 'ev-1', trainer: 'Sarah Chen', score: 94 },
      { id: 'ev-2', trainer: 'Michael Park', score: 88 },
    ],
  })
})
