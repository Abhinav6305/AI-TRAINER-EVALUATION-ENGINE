import { Router } from 'express'
import { requireAuth } from '../services/auth-middleware.js'
import { SessionModel, MetricModel, TranscriptModel, InsightModel, EvaluationModel, TrainerModel } from '../models.js'

export const analyticsRouter = Router()
analyticsRouter.use(requireAuth)

analyticsRouter.get('/session/:sessionId', async (req, res) => {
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

    const metrics = await MetricModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    const transcripts = await TranscriptModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    const insights = await InsightModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    const evaluation = await EvaluationModel.findOne({ session: sessionId }).lean()

    res.json({
      sessionId,
      metrics,
      transcripts,
      insights,
      evaluation
    })
  } catch (error) {
    console.error('Analytics session data error:', error)
    res.status(500).json({ error: 'Failed to load session analytics' })
  }
})

analyticsRouter.get('/metrics/:sessionId', async (req, res) => {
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

    const metrics = await MetricModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    res.json({ metrics })
  } catch (error) {
    console.error('Session metrics error:', error)
    res.status(500).json({ error: 'Failed to load metrics' })
  }
})

analyticsRouter.get('/summary', async (req, res) => {
  try {
    const user = req.user as any
    const trainerIds = await TrainerModel.find({ user: user.id }).select('_id').lean()
    const sessions = await SessionModel.find({ trainer: { $in: trainerIds }, status: 'completed' })
      .sort({ endedAt: -1 })
      .limit(5)
      .populate('trainer')
      .lean()

    const evaluationMap = new Map(
      (await EvaluationModel.find({ session: { $in: sessions.map((session) => session._id) } })
        .select('session overallScore engagementScore confidenceScore')
        .lean())
        .map((evaluation) => [evaluation.session, evaluation])
    )

    res.json({
      summary: sessions.map((session: any) => {
        const evaluation = evaluationMap.get(session._id)
        return {
          id: session._id,
          title: session.title,
          trainer: session.trainer?.displayName || 'Unknown Trainer',
          status: session.status,
          score: evaluation?.overallScore ?? 0,
          engagement: evaluation?.engagementScore ?? 0,
          updatedAt: session.updatedAt
        }
      })
    })
  } catch (error) {
    console.error('Analytics summary error:', error)
    res.status(500).json({ error: 'Failed to load analytics summary' })
  }
})
