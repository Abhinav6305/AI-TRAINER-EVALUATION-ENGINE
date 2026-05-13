import { EvaluationModel, ReportModel, SessionModel, TranscriptModel, MetricModel, InsightModel } from '../models.js'
import { generateComprehensiveEvaluation, RealtimeMetrics } from './ai/evaluation-engine.js'
import { generateSessionReport } from './ai/llm-service.js'
import { v4 as uuidv4 } from 'uuid'

export async function createGuestTrainerSession(trainerId: string, title: string, userId: string) {
  return SessionModel.create({
    _id: uuidv4(),
    trainer: trainerId,
    title,
    status: 'scheduled'
  })
}

export async function finalizeSessionPipeline(sessionId: string) {
  const session = await SessionModel.findById(sessionId)
  if (!session) {
    throw new Error('Session not found')
  }

  if (session.status === 'completed') {
    return null
  }

  const transcripts = await TranscriptModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()
  const metrics = await MetricModel.find({ session: sessionId }).sort({ timestamp: 1 }).lean()

  const fullTranscript = transcripts.map((item) => item.text).join(' ')
  const sessionDurationSeconds = session.endedAt && session.startedAt
    ? Math.round((session.endedAt.getTime() - session.startedAt.getTime()) / 1000)
    : Math.max(0, Math.round((Date.now() - (session.startedAt?.getTime() || Date.now())) / 1000))

  const evaluation = await generateComprehensiveEvaluation(fullTranscript, metrics as RealtimeMetrics[], sessionDurationSeconds)

  const evaluationDoc = await EvaluationModel.create({
    session: session._id,
    trainer: session.trainer,
    overallScore: evaluation.overallScore,
    clarityScore: evaluation.clarityScore,
    empathyScore: evaluation.empathyScore,
    confidenceScore: evaluation.confidenceScore,
    engagementScore: evaluation.engagementScore,
    pacingScore: evaluation.pacingScore,
    recommendations: evaluation.recommendations,
    strengths: evaluation.strengths,
    areasForImprovement: evaluation.areasForImprovement
  })

  const reportText = await generateSessionReport({
    transcript: fullTranscript,
    duration: sessionDurationSeconds,
    metrics: {
      confidence: evaluation.confidenceScore,
      engagement: evaluation.engagementScore,
      pace: evaluation.pacingScore
    }
  })

  const reportDoc = await ReportModel.create({
    evaluation: evaluationDoc._id,
    format: 'json',
    storageUrl: `reports/${evaluationDoc._id}.json`
  })

  await InsightModel.create({
    session: session._id,
    type: 'final',
    message: evaluation.recommendations.join(' '),
    summary: evaluation.strengths.join(' '),
    confidence: evaluation.overallScore,
    sentiment: 'positive',
    timestamp: Date.now()
  })

  return {
    session,
    evaluation: evaluationDoc,
    report: reportDoc,
    content: reportText
  }
}
