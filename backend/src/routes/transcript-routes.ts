import { Router } from 'express'
import { requireAuth } from '../services/auth-middleware.js'
import { TranscriptModel, InsightModel, SessionModel } from '../models.js'

export const transcriptRouter = Router()
transcriptRouter.use(requireAuth)

transcriptRouter.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer')

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }
    if ((session.trainer as any)?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    const transcripts = await TranscriptModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    const insights = await InsightModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()

    res.json({ sessionId, transcripts, insights })
  } catch (error) {
    console.error('Transcript route error:', error)
    res.status(500).json({ error: 'Failed to fetch transcript data' })
  }
})
