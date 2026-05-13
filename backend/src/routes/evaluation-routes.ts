import { Router } from 'express'
import { z } from 'zod'
import { requireAuth } from '../services/auth-middleware.js'
import { TrainerModel, SessionModel, TranscriptModel, MetricModel, EvaluationModel } from '../models.js'
import { finalizeSessionPipeline } from '../services/session-service.js'
import { v4 as uuidv4 } from 'uuid'

export const evaluationRouter = Router()
evaluationRouter.use(requireAuth)

const createSessionSchema = z.object({
  trainerId: z.string().uuid().optional(),
  title: z.string().min(1).max(200),
  specialization: z.string().optional()
})

const updateSessionSchema = z.object({
  status: z.enum(['scheduled', 'in-progress', 'completed', 'cancelled']).optional(),
  title: z.string().min(1).max(200).optional(),
})

async function resolveTrainer(user: any, displayName?: string, specialization?: string) {
  const name = displayName || user.full_name || 'Guest Trainer'
  const trainer = await TrainerModel.findOne({ user: user.id, displayName: name })
  if (trainer) return trainer

  return TrainerModel.create({
    user: user.id,
    displayName: name,
    specialization: specialization || 'AI evaluation'
  })
}

// Create new evaluation session
evaluationRouter.post('/sessions', async (req, res) => {
  try {
    const user = req.user as any
    const parsed = createSessionSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid session payload' })
    }

    const { trainerId, title, specialization } = parsed.data
    let trainer = null

    if (trainerId) {
      trainer = await TrainerModel.findById(trainerId)
    } else {
      trainer = await resolveTrainer(user, undefined, specialization)
    }

    if (!trainer) {
      return res.status(400).json({ error: 'Trainer profile could not be resolved' })
    }

    const session = await SessionModel.create({
      _id: uuidv4(),
      trainer: trainer._id,
      title,
      status: 'scheduled'
    })

    res.status(201).json({
      session: session.toObject(),
      message: 'Evaluation session created successfully'
    })
  } catch (error) {
    console.error('Create session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Start evaluation session by sessionId
evaluationRouter.post('/start', async (req, res) => {
  try {
    const { sessionId } = req.body
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer')

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.trainer.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    session.status = 'in-progress'
    session.startedAt = new Date()
    await session.save()

    res.json({
      sessionId,
      status: 'in-progress',
      startedAt: session.startedAt,
      wsChannel: `evaluation:${sessionId}`,
      message: 'Evaluation session started successfully'
    })
  } catch (error) {
    console.error('Start session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

evaluationRouter.post('/sessions/:sessionId/start', async (req, res) => {
  try {
    const { sessionId } = req.params
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer')

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.trainer.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    session.status = 'in-progress'
    session.startedAt = new Date()
    await session.save()

    res.json({
      sessionId,
      status: 'in-progress',
      startedAt: session.startedAt,
      wsChannel: `evaluation:${sessionId}`,
      message: 'Evaluation session started successfully'
    })
  } catch (error) {
    console.error('Start session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

evaluationRouter.post('/end', async (req, res) => {
  try {
    const { sessionId } = req.body
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer')

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.trainer.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    session.status = 'completed'
    session.endedAt = new Date()
    await session.save()

    const pipelineResult = await finalizeSessionPipeline(sessionId)

    res.json({
      session: session.toObject(),
      evaluation: pipelineResult?.evaluation || null,
      report: pipelineResult?.report || null,
      message: 'Evaluation session completed and report generated successfully'
    })
  } catch (error) {
    console.error('End session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

evaluationRouter.post('/sessions/:sessionId/end', async (req, res) => {
  try {
    const { sessionId } = req.params
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer')

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.trainer.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    session.status = 'completed'
    session.endedAt = new Date()
    await session.save()

    const pipelineResult = await finalizeSessionPipeline(sessionId)

    res.json({
      session: session.toObject(),
      evaluation: pipelineResult?.evaluation || null,
      report: pipelineResult?.report || null,
      message: 'Evaluation session completed and report generated successfully'
    })
  } catch (error) {
    console.error('End session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get user sessions
evaluationRouter.get('/sessions', async (req, res) => {
  try {
    const user = req.user as any
    const { status, limit = '20', offset = '0' } = req.query

    const query: any = {}
    const trainerIds = await TrainerModel.find({ user: user.id }).select('_id').lean()
    query.trainer = { $in: trainerIds.map((trainer) => trainer._id) }

    if (status) {
      query.status = status as string
    }

    const sessions = await SessionModel.find(query)
      .sort({ createdAt: -1 })
      .skip(Math.max(0, Number(offset)))
      .limit(Math.min(100, Number(limit)))
      .populate('trainer')
      .lean()

    res.json({
      sessions: sessions.map((session) => ({
        ...session,
        trainerName: (session.trainer as any)?.displayName || 'Unknown Trainer'
      })),
      total: sessions.length
    })
  } catch (error) {
    console.error('Get sessions error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

evaluationRouter.get('/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer').lean()

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if ((session.trainer as any)?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.json({ session })
  } catch (error) {
    console.error('Get session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get session details
evaluationRouter.get('/sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params
    const user = req.user as any
    const session = await SessionModel.findById(sessionId).populate('trainer').lean()

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if ((session.trainer as any)?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.json({ session })
  } catch (error) {
    console.error('Get session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update session
evaluationRouter.put('/sessions/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params
    const user = req.user as any
    const parsed = updateSessionSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid update data' })
    }

    const session = await SessionModel.findById(sessionId).populate('trainer')
    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }
    if ((session.trainer as any)?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    if (parsed.data.title) session.title = parsed.data.title
    if (parsed.data.status) session.status = parsed.data.status
    await session.save()

    res.json({
      session: session.toObject(),
      message: 'Session updated successfully'
    })
  } catch (error) {
    console.error('Update session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get trainer profiles
evaluationRouter.get('/trainers', async (req, res) => {
  try {
    const user = req.user as any
    const trainers = await TrainerModel.find({ user: user.id }).lean()
    res.json({ trainers })
  } catch (error) {
    console.error('Get trainers error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Create trainer profile
evaluationRouter.post('/trainers', async (req, res) => {
  try {
    const user = req.user as any
    const { displayName, specialization } = req.body

    if (!displayName) {
      return res.status(400).json({ error: 'Display name is required' })
    }

    const trainer = await TrainerModel.create({
      user: user.id,
      displayName,
      specialization: specialization || 'Trainer Evaluation'
    })

    res.status(201).json({
      trainer,
      message: 'Trainer profile created successfully'
    })
  } catch (error) {
    console.error('Create trainer error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get evaluation history
evaluationRouter.get('/history', async (req, res) => {
  try {
    const user = req.user as any
    const limit = Math.min(100, Number(req.query.limit || 10))
    const offset = Math.max(0, Number(req.query.offset || 0))

    const trainerIds = await TrainerModel.find({ user: user.id }).select('_id').lean()

    const evaluations = await EvaluationModel.find({ trainer: { $in: trainerIds.map((t) => t._id) } })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .populate('session')
      .populate('trainer')
      .lean()

    res.json({
      evaluations: evaluations.map((evaluation) => ({
        ...evaluation,
        sessionTitle: (evaluation.session as any)?.title || 'Unknown',
        trainerName: (evaluation.trainer as any)?.displayName || 'Unknown'
      })),
      total: evaluations.length
    })
  } catch (error) {
    console.error('Get evaluation history error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})
