import { Router } from 'express'
import { requireAuth } from '../services/auth-middleware.js'
import { SessionModel, TrainerModel, EvaluationModel, TranscriptModel, ReportModel } from '../models.js'

export const dashboardRouter = Router()

dashboardRouter.use(requireAuth)

async function getUserTrainerIds(userId: string) {
  const trainers = await TrainerModel.find({ user: userId }).select('_id').lean()
  return trainers.map((trainer) => trainer._id)
}

async function getUserSessionIds(trainerIds: string[]) {
  const sessions = await SessionModel.find({ trainer: { $in: trainerIds } }).select('_id').lean()
  return sessions.map((session) => session._id)
}

dashboardRouter.get('/stats', async (req, res) => {
  try {
    const user = req.user as any
    const trainerIds = await getUserTrainerIds(user.id)
    const sessionIds = await getUserSessionIds(trainerIds)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)

    const [sessionsThisWeek, completedSessions, totalTranscripts, evaluationStats] = await Promise.all([
      SessionModel.countDocuments({ trainer: { $in: trainerIds }, createdAt: { $gte: weekAgo } }),
      SessionModel.countDocuments({ trainer: { $in: trainerIds }, status: 'completed' }),
      TranscriptModel.countDocuments({ session: { $in: sessionIds } }),
      EvaluationModel.aggregate([
        { $match: { trainer: { $in: trainerIds } } },
        {
          $group: {
            _id: null,
            avgScore: { $avg: '$overallScore' },
            avgEngagement: { $avg: '$engagementScore' },
            avgConfidence: { $avg: '$confidenceScore' }
          }
        }
      ])
    ])

    const averages = evaluationStats[0] || { avgScore: 0, avgEngagement: 0, avgConfidence: 0 }

    const sessionDurationResult = await SessionModel.aggregate([
      {
        $match: {
          trainer: { $in: trainerIds },
          status: 'completed',
          startedAt: { $exists: true },
          endedAt: { $exists: true }
        }
      },
      {
        $project: {
          durationSeconds: { $divide: [{ $subtract: ['$endedAt', '$startedAt'] }, 1000] }
        }
      },
      {
        $group: {
          _id: null,
          avgDuration: { $avg: '$durationSeconds' }
        }
      }
    ])

    const avgSessionLength = sessionDurationResult[0]?.avgDuration
      ? `${Math.round(sessionDurationResult[0].avgDuration / 60)}m`
      : '0m'

    res.json({
      stats: {
        sessionsThisWeek,
        completedSessions,
        activeTrainers: trainerIds.length,
        totalTranscripts,
        averageScore: Math.round(averages.avgScore || 0),
        averageEngagement: Math.round(averages.avgEngagement || 0),
        averageConfidence: Math.round(averages.avgConfidence || 0),
        avgSessionLength,
        hoursAnalyzed: Math.round(totalTranscripts * 0.02)
      }
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    res.status(500).json({ error: 'Failed to fetch dashboard stats' })
  }
})

dashboardRouter.get('/recent-sessions', async (req, res) => {
  try {
    const user = req.user as any
    const trainerIds = await getUserTrainerIds(user.id)
    const sessions = await SessionModel.find({ trainer: { $in: trainerIds } })
      .sort({ updatedAt: -1 })
      .limit(8)
      .populate('trainer')
      .lean()

    const evaluationMap = new Map(
      (await EvaluationModel.find({ session: { $in: sessions.map((session) => session._id) } })
        .select('session overallScore engagementScore confidenceScore')
        .lean())
        .map((evaluation) => [evaluation.session, evaluation])
    )

    res.json({
      recentSessions: sessions.map((session: any) => {
        const evaluation = evaluationMap.get(session._id)
        return {
          id: session._id,
          title: session.title,
          status: session.status,
          trainerName: session.trainer?.displayName || 'Unknown Trainer',
          score: evaluation?.overallScore ?? 0,
          engagement: evaluation?.engagementScore ?? 0,
          updatedAt: session.updatedAt
        }
      })
    })
  } catch (error) {
    console.error('Dashboard recent sessions error:', error)
    res.status(500).json({ error: 'Failed to load recent sessions' })
  }
})

dashboardRouter.get('/top-trainers', async (req, res) => {
  try {
    const user = req.user as any
    const trainerIds = await getUserTrainerIds(user.id)
    const trainerScores = await EvaluationModel.aggregate([
      { $match: { trainer: { $in: trainerIds } } },
      {
        $group: {
          _id: '$trainer',
          averageScore: { $avg: '$overallScore' },
          sessions: { $sum: 1 }
        }
      },
      { $sort: { averageScore: -1 } },
      { $limit: 6 }
    ])

    const trainers = await TrainerModel.find({ _id: { $in: trainerScores.map((item) => item._id) } }).lean()
    const trainerMap = new Map(trainers.map((trainer) => [trainer._id, trainer]))

    res.json({
      topTrainers: trainerScores.map((trainer: any) => ({
        name: trainerMap.get(trainer._id)?.displayName || 'Unknown Trainer',
        overallScore: Math.round(trainer.averageScore || 0),
        sessions: trainer.sessions,
        initials:
          trainerMap
            .get(trainer._id)
            ?.displayName?.split(' ')
            .map((part: string) => part[0])
            .join('') || 'TR'
      }))
    })
  } catch (error) {
    console.error('Dashboard top trainers error:', error)
    res.status(500).json({ error: 'Failed to load top trainers' })
  }
})

dashboardRouter.get('/reports', async (req, res) => {
  try {
    const user = req.user as any
    const trainerIds = await getUserTrainerIds(user.id)
    const evaluationIds = (await EvaluationModel.find({ trainer: { $in: trainerIds } }).select('_id').lean()).map((item) => item._id)

    const reports = await ReportModel.find({ evaluation: { $in: evaluationIds } })
      .sort({ createdAt: -1 })
      .populate({ path: 'evaluation', populate: { path: 'session trainer' } })
      .lean()

    res.json({
      reports: reports.map((report: any) => ({
        id: report._id,
        format: report.format,
        createdAt: report.createdAt,
        sessionTitle: report.evaluation?.session?.title || 'Unknown Session',
        trainerName: report.evaluation?.trainer?.displayName || 'Unknown Trainer',
        overallScore: report.evaluation?.overallScore ?? 0
      }))
    })
  } catch (error) {
    console.error('Dashboard reports error:', error)
    res.status(500).json({ error: 'Failed to load reports' })
  }
})
