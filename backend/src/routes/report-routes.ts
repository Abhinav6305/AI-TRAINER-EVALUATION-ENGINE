import { Router } from 'express'
import { z } from 'zod'
import { requireAuth } from '../services/auth-middleware.js'
import { SessionModel, TranscriptModel, MetricModel, EvaluationModel, ReportModel, TrainerModel } from '../models.js'
import { generateComprehensiveEvaluation } from '../services/ai/evaluation-engine.js'
import { generateSessionReport } from '../services/ai/llm-service.js'
import { v4 as uuidv4 } from 'uuid'

export const reportRouter = Router()
reportRouter.use(requireAuth)

const generateReportSchema = z.object({
  sessionId: z.string().uuid(),
  format: z.enum(['pdf', 'csv', 'json']).default('json')
})

// Generate evaluation report
reportRouter.post('/generate', async (req, res) => {
  try {
    const user = req.user as any
    const parsed = generateReportSchema.safeParse(req.body)

    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid report generation data' })
    }

    const { sessionId, format } = parsed.data
    const session = await SessionModel.findById(sessionId).populate('trainer')

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }
    if ((session.trainer as any)?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    const transcripts = await TranscriptModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    if (transcripts.length === 0) {
      return res.status(400).json({ error: 'No transcript data available for this session' })
    }

    const fullTranscript = transcripts.map((t) => t.text).join(' ')
    const sessionDuration = session.endedAt && session.startedAt
      ? (session.endedAt.getTime() - session.startedAt.getTime()) / 1000
      : (Date.now() - (session.startedAt?.getTime() || Date.now())) / 1000

    const metrics = await MetricModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    const evaluationData = await generateComprehensiveEvaluation(
      fullTranscript,
      metrics as any,
      sessionDuration
    )

    const evaluation = await EvaluationModel.create({
      session: session._id,
      trainer: (session.trainer as any)._id,
      overallScore: evaluationData.overallScore,
      clarityScore: evaluationData.clarityScore,
      empathyScore: evaluationData.empathyScore,
      confidenceScore: evaluationData.confidenceScore,
      engagementScore: evaluationData.engagementScore,
      pacingScore: evaluationData.pacingScore,
      recommendations: evaluationData.recommendations,
      strengths: evaluationData.strengths,
      areasForImprovement: evaluationData.areasForImprovement
    })

    const report = await ReportModel.create({
      evaluation: evaluation._id,
      format,
      storageUrl: `reports/${evaluation._id}.${format}`
    })

    const reportContent = await generateSessionReport({
      transcript: fullTranscript,
      duration: sessionDuration,
      metrics: {
        confidence: evaluationData.confidenceScore,
        engagement: evaluationData.engagementScore,
        pace: evaluationData.pacingScore
      }
    })

    res.json({
      success: true,
      report: {
        id: report._id,
        evaluationId: evaluation._id,
        sessionId: session._id,
        format,
        generatedAt: new Date().toISOString(),
        evaluation: evaluationData,
        session: {
          title: session.title,
          trainer: (session.trainer as any)?.displayName || 'Unknown Trainer',
          duration: sessionDuration,
          transcriptCount: transcripts.length
        },
        content: reportContent,
        downloadUrl: `/api/reports/${report._id}/download`
      },
      message: 'Evaluation report generated successfully'
    })
  } catch (error) {
    console.error('Generate report error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get user's reports
reportRouter.get('/', async (req, res) => {
  try {
    const user = req.user as any
    const limit = Math.min(100, Number(req.query.limit || 20))
    const offset = Math.max(0, Number(req.query.offset || 0))

    const trainerIds = await TrainerModel.find({ user: user.id }).select('_id').lean()
    const evaluationIds = (await EvaluationModel.find({ trainer: { $in: trainerIds.map((trainer) => trainer._id) } })
      .select('_id')
      .lean()).map((evaluation) => evaluation._id)

    const reports = await ReportModel.find({ evaluation: { $in: evaluationIds } })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .populate({ path: 'evaluation', populate: { path: 'session trainer' } })
      .lean()

    res.json({
      reports: reports.map((report) => ({
        id: report._id,
        format: report.format,
        createdAt: report.createdAt,
        sessionTitle: report.evaluation?.session?.title || 'Unknown Session',
        trainerName: report.evaluation?.trainer?.displayName || 'Unknown Trainer',
        overallScore: report.evaluation?.overallScore || 0
      })),
      total: reports.length
    })
  } catch (error) {
    console.error('Get reports error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get specific report
reportRouter.get('/:reportId', async (req, res) => {
  try {
    const { reportId } = req.params
    const user = req.user as any
    const report = await ReportModel.findById(reportId)
      .populate({ path: 'evaluation', populate: { path: 'session trainer' } })
      .lean()

    if (!report) {
      return res.status(404).json({ error: 'Report not found' })
    }

    if ((report.evaluation as any)?.trainer?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.json({ report })
  } catch (error) {
    console.error('Get report error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Download report
reportRouter.get('/:reportId/download', async (req, res) => {
  try {
    const { reportId } = req.params
    const user = req.user as any
    const report = await ReportModel.findById(reportId)
      .populate({ path: 'evaluation', populate: { path: 'session trainer' } })
      .lean()

    if (!report) {
      return res.status(404).json({ error: 'Report not found' })
    }
    if ((report.evaluation as any)?.trainer?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    const sessionId = (report.evaluation as any)?.session?._id
    const transcripts = await TranscriptModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
    const fullTranscript = transcripts.map((t) => t.text).join(' ')
    const startedAt = (report.evaluation as any)?.session?.startedAt
    const endedAt = (report.evaluation as any)?.session?.endedAt
    const sessionDuration = startedAt && endedAt ? (new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 1000 : 0

    const reportContent = await generateSessionReport({
      transcript: fullTranscript,
      duration: sessionDuration,
      metrics: {
        confidence: (report.evaluation as any)?.confidenceScore || 0,
        engagement: (report.evaluation as any)?.engagementScore || 0,
        pace: (report.evaluation as any)?.pacingScore || 0
      }
    })

    if (report.format === 'json') {
      res.setHeader('Content-Type', 'application/json')
      res.setHeader('Content-Disposition', `attachment; filename="aura-report-${reportId}.json"`)
      res.json({
        reportId,
        sessionTitle: (report.evaluation as any)?.session?.title || 'Session report',
        trainer: (report.evaluation as any)?.trainer?.displayName || 'Trainer',
        evaluation: report.evaluation,
        content: reportContent,
        generatedAt: new Date().toISOString()
      })
    } else {
      res.setHeader('Content-Type', 'text/plain')
      res.setHeader('Content-Disposition', `attachment; filename="aura-report-${reportId}.txt"`)
      res.send(reportContent)
    }
  } catch (error) {
    console.error('Download report error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Share report
reportRouter.post('/:reportId/share', async (req, res) => {
  try {
    const { reportId } = req.params
    const user = req.user as any
    const report = await ReportModel.findById(reportId).populate({ path: 'evaluation', populate: { path: 'trainer' } })

    if (!report) {
      return res.status(404).json({ error: 'Report not found or access denied' })
    }
    if ((report.evaluation as any)?.trainer?.user !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' })
    }

    report.sharedToken = uuidv4()
    await report.save()

    const shareUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/shared-report/${report.sharedToken}`
    res.json({ shareUrl, shareToken: report.sharedToken, message: 'Report sharing link generated successfully' })
  } catch (error) {
    console.error('Share report error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get shared report
reportRouter.get('/shared/:shareToken', async (req, res) => {
  try {
    const { shareToken } = req.params
    const report = await ReportModel.findOne({ sharedToken: shareToken }).populate({ path: 'evaluation', populate: { path: 'session trainer' } }).lean()

    if (!report) {
      return res.status(404).json({ error: 'Shared report not found' })
    }

    res.json({
      report: {
        id: report._id,
        sessionTitle: (report.evaluation as any)?.session?.title || 'Shared Session',
        trainer: (report.evaluation as any)?.trainer?.displayName || 'Trainer',
        evaluation: report.evaluation,
        createdAt: report.createdAt
      }
    })
  } catch (error) {
    console.error('Get shared report error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})
