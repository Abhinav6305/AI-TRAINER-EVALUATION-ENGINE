interface WhisperFlowResponse {
  text?: string
  transcript?: string
}

export async function transcribeAudioChunk(chunkBase64: string): Promise<{ text: string }> {
  const endpoint = process.env.WHISPERFLOW_API_URL
  const apiKey = process.env.WHISPERFLOW_API_KEY

  if (!endpoint || !apiKey) {
    return { text: 'Live transcript unavailable: WhisperFlow credentials missing.' }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      audio: chunkBase64,
      format: 'base64',
      task: 'transcribe',
      language: 'en',
    }),
  })

  if (!response.ok) {
    throw new Error(`WhisperFlow error ${response.status}`)
  }

  const data = (await response.json()) as WhisperFlowResponse
  return {
    text: data.text ?? data.transcript ?? 'No transcript generated.',
  }
}
