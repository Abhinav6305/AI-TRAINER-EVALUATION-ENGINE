interface LlmApiResponse {
  summary?: string
  recommendation?: string
  output?: string
}

export async function analyzeTranscriptSnippet(
  transcript: string
): Promise<{ summary: string; recommendation: string }> {
  const endpoint = process.env.FREE_LLM_API_URL
  const apiKey = process.env.FREE_LLM_API_KEY

  if (!endpoint || !apiKey) {
    return {
      summary: 'Local fallback summary: speaking pattern appears stable.',
      recommendation: 'Recommendation: slightly slow down explanations during technical sections.',
    }
  }

  const prompt = [
    'You are AURA, an AI trainer evaluation engine.',
    'Analyze transcript snippet and return concise summary + recommendation.',
    'Focus on confidence, engagement, pacing, communication quality.',
    `Transcript: """${transcript}"""`,
  ].join('\n')

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      temperature: 0.2,
      max_tokens: 220,
    }),
  })

  if (!response.ok) {
    throw new Error(`LLM API error ${response.status}`)
  }

  const data = (await response.json()) as LlmApiResponse
  const text = data.output ?? ''
  return {
    summary: data.summary ?? text.slice(0, 180) ?? 'Summary unavailable.',
    recommendation:
      data.recommendation ??
      'Trainer confidence decreased during technical explanation. Encourage slower pacing and interactive checks.',
  }
}
