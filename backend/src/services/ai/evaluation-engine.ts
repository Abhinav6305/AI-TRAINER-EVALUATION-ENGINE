export function scoreRealtimeMetrics(transcript: string, summary: string) {
  const words = transcript.split(/\s+/).filter(Boolean)
  const wpmEstimate = Math.min(165, Math.max(90, words.length * 22))

  const confidenceSignals = ['confident', 'clear', 'structured', 'excellent']
  const engagementSignals = ['question', 'interactive', 'story', 'example']

  const combined = `${transcript} ${summary}`.toLowerCase()
  const confidenceBoost = confidenceSignals.filter((w) => combined.includes(w)).length * 4
  const engagementBoost = engagementSignals.filter((w) => combined.includes(w)).length * 5

  return {
    confidence: Math.min(98, 72 + confidenceBoost + Math.round(Math.random() * 8)),
    engagement: Math.min(99, 68 + engagementBoost + Math.round(Math.random() * 10)),
    pace: wpmEstimate,
  }
}
