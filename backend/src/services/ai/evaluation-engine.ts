import { analyzeTranscriptSnippet, AnalysisResult } from './llm-service.js'

export interface RealtimeMetrics {
  confidence: number
  engagement: number
  pace: number
  clarity: number
  emotionalTone: 'positive' | 'neutral' | 'negative'
  timestamp: number
}

export interface EvaluationResult {
  overallScore: number
  clarityScore: number
  empathyScore: number
  confidenceScore: number
  engagementScore: number
  pacingScore: number
  recommendations: string[]
  strengths: string[]
  areasForImprovement: string[]
}

export function scoreRealtimeMetrics(transcript: string, analysis?: AnalysisResult): RealtimeMetrics {
  const words = transcript.split(/\s+/).filter(Boolean)
  const wpmEstimate = Math.min(180, Math.max(80, words.length * 15)) // Rough WPM calculation

  // Base scores
  let confidence = 75
  let engagement = 70
  let clarity = 78
  let emotionalTone: 'positive' | 'neutral' | 'negative' = 'neutral'

  // Analyze transcript content
  const lowerTranscript = transcript.toLowerCase()

  // Confidence indicators
  const confidenceSignals = ['confident', 'clear', 'structured', 'excellent', 'well', 'good']
  const confidenceMatches = confidenceSignals.filter(word => lowerTranscript.includes(word)).length
  confidence += confidenceMatches * 3

  // Engagement indicators
  const engagementSignals = ['question', 'interactive', 'story', 'example', 'let me show', 'imagine', 'think about']
  const engagementMatches = engagementSignals.filter(phrase => lowerTranscript.includes(phrase)).length
  engagement += engagementMatches * 4

  // Clarity indicators
  const claritySignals = ['simply put', 'in other words', 'to clarify', 'let me explain', 'step by step']
  const clarityMatches = claritySignals.filter(phrase => lowerTranscript.includes(phrase)).length
  clarity += clarityMatches * 5

  // Emotional tone analysis
  const positiveWords = ['great', 'excellent', 'wonderful', 'amazing', 'fantastic', 'love', 'enjoy']
  const negativeWords = ['difficult', 'hard', 'struggle', 'problem', 'issue', 'confusing']

  const positiveCount = positiveWords.filter(word => lowerTranscript.includes(word)).length
  const negativeCount = negativeWords.filter(word => lowerTranscript.includes(word)).length

  if (positiveCount > negativeCount) {
    emotionalTone = 'positive'
    confidence += 5
    engagement += 3
  } else if (negativeCount > positiveCount) {
    emotionalTone = 'negative'
    confidence -= 5
    engagement -= 3
  }

  // Use AI analysis if available
  if (analysis) {
    confidence = Math.max(confidence, analysis.confidence)
    if (analysis.sentiment === 'positive') {
      emotionalTone = 'positive'
      engagement += 5
    } else if (analysis.sentiment === 'negative') {
      emotionalTone = 'negative'
      engagement -= 5
    }
  }

  // Add some randomness for realism
  confidence = Math.min(98, Math.max(60, confidence + (Math.random() * 8 - 4)))
  engagement = Math.min(99, Math.max(55, engagement + (Math.random() * 10 - 5)))
  clarity = Math.min(95, Math.max(65, clarity + (Math.random() * 6 - 3)))

  return {
    confidence: Math.round(confidence),
    engagement: Math.round(engagement),
    pace: Math.round(wpmEstimate),
    clarity: Math.round(clarity),
    emotionalTone,
    timestamp: Date.now()
  }
}

export async function generateComprehensiveEvaluation(
  sessionTranscript: string,
  metrics: RealtimeMetrics[],
  sessionDuration: number
): Promise<EvaluationResult> {
  const analysis = await analyzeTranscriptSnippet(sessionTranscript)

  // Calculate average metrics
  const avgConfidence = metrics.length ? metrics.reduce((sum, m) => sum + m.confidence, 0) / metrics.length : 75
  const avgEngagement = metrics.length ? metrics.reduce((sum, m) => sum + m.engagement, 0) / metrics.length : 70
  const avgClarity = metrics.length ? metrics.reduce((sum, m) => sum + m.clarity, 0) / metrics.length : 78

  // Calculate pacing score based on WPM (ideal range: 120-150 WPM)
  const avgPace = metrics.length ? metrics.reduce((sum, m) => sum + m.pace, 0) / metrics.length : 135
  const pacingScore = Math.max(0, Math.min(100, 100 - Math.abs(avgPace - 135) * 2))

  // Calculate empathy score based on emotional tone and engagement
  const positiveToneCount = metrics.filter(m => m.emotionalTone === 'positive').length
  const empathyScore = Math.min(100, 60 + (positiveToneCount / metrics.length) * 30 + avgEngagement * 0.1)

  // Overall score calculation
  const overallScore = Math.round(
    (avgConfidence * 0.25) +
    (avgEngagement * 0.25) +
    (avgClarity * 0.2) +
    (pacingScore * 0.15) +
    (empathyScore * 0.15)
  )

  // Generate recommendations based on scores
  const recommendations: string[] = []
  const strengths: string[] = []
  const areasForImprovement: string[] = []

  if (avgConfidence > 85) {
    strengths.push('Excellent confidence and poise throughout the session')
  } else if (avgConfidence < 70) {
    areasForImprovement.push('Work on building confidence through preparation and practice')
    recommendations.push('Practice presentations in front of a mirror or record yourself')
  }

  if (avgEngagement > 80) {
    strengths.push('Strong engagement with audience through interactive elements')
  } else if (avgEngagement < 65) {
    areasForImprovement.push('Increase audience engagement with questions and interactive elements')
    recommendations.push('Incorporate more questions and real-world examples')
  }

  if (avgClarity > 85) {
    strengths.push('Clear and understandable communication style')
  } else if (avgClarity < 75) {
    areasForImprovement.push('Improve clarity by simplifying complex concepts')
    recommendations.push('Use simpler language and provide more explanations')
  }

  if (pacingScore > 85) {
    strengths.push('Well-paced delivery that maintains audience attention')
  } else if (pacingScore < 70) {
    areasForImprovement.push('Adjust speaking pace for better comprehension')
    recommendations.push(avgPace > 150 ? 'Slow down delivery pace' : 'Increase pace to maintain energy')
  }

  if (empathyScore > 80) {
    strengths.push('Strong empathetic connection with audience')
  } else if (empathyScore < 70) {
    areasForImprovement.push('Develop stronger empathetic communication')
    recommendations.push('Show more understanding of audience perspective and challenges')
  }

  // Add AI-generated insights
  if (analysis.recommendation) {
    recommendations.push(analysis.recommendation)
  }

  return {
    overallScore,
    clarityScore: Math.round(avgClarity),
    empathyScore: Math.round(empathyScore),
    confidenceScore: Math.round(avgConfidence),
    engagementScore: Math.round(avgEngagement),
    pacingScore: Math.round(pacingScore),
    recommendations,
    strengths,
    areasForImprovement
  }
}

export function generateRealtimeInsight(metrics: RealtimeMetrics, transcript: string): string {
  const insights = [
    `Confidence level: ${metrics.confidence}%`,
    `Engagement score: ${metrics.engagement}%`,
    `Speaking pace: ${metrics.pace} WPM`,
    `Communication clarity: ${metrics.clarity}%`,
    `Emotional tone: ${metrics.emotionalTone}`
  ]

  // Add contextual insights based on metrics
  if (metrics.confidence < 70) {
    insights.push('Consider taking a moment to regroup and regain confidence')
  }

  if (metrics.engagement < 65) {
    insights.push('Try asking the audience a question to increase engagement')
  }

  if (metrics.pace > 160) {
    insights.push('Speaking pace is fast - consider slowing down for better comprehension')
  } else if (metrics.pace < 100) {
    insights.push('Speaking pace is slow - consider increasing energy to maintain attention')
  }

  if (metrics.emotionalTone === 'negative') {
    insights.push('Consider adopting a more positive and encouraging tone')
  }

  return insights[Math.floor(Math.random() * insights.length)]
}
