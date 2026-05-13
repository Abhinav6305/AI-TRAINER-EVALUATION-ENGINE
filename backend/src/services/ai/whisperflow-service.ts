import axios from 'axios'

interface WhisperFlowResponse {
  text?: string
  transcript?: string
  error?: string
}

export interface TranscriptionResult {
  text: string
  confidence?: number
  language?: string
  duration?: number
}

export async function transcribeAudioChunk(chunkBase64: string): Promise<TranscriptionResult> {
  const endpoint = process.env.WHISPERFLOW_API_URL || 'https://api.whisperflow.com/v1/transcribe'
  const apiKey = process.env.WHISPERFLOW_API_KEY || 'apf_ttx5vavwp115unxxtnrooh5v'

  if (!endpoint || !apiKey) {
    console.warn('WhisperFlow credentials missing, using fallback transcription')
    return {
      text: 'Live transcript unavailable: WhisperFlow credentials missing.',
      confidence: 0.5
    }
  }

  try {
    const response = await axios.post(endpoint, {
      audio: chunkBase64,
      format: 'base64',
      task: 'transcribe',
      language: 'en',
      response_format: 'json'
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000 // 10 second timeout
    })

    const data = response.data as WhisperFlowResponse

    if (data.error) {
      throw new Error(`WhisperFlow API error: ${data.error}`)
    }

    return {
      text: data.text || data.transcript || 'No transcript generated.',
      confidence: 0.9, // WhisperFlow doesn't provide confidence, using default
      language: 'en',
      duration: 0
    }
  } catch (error: any) {
    console.error('WhisperFlow transcription error:', error.message)

    // Fallback transcription for demo purposes
    return {
      text: 'Live transcription temporarily unavailable. Using fallback mode.',
      confidence: 0.3
    }
  }
}

export async function transcribeAudioFile(filePath: string): Promise<TranscriptionResult> {
  const endpoint = process.env.WHISPERFLOW_API_URL || 'https://api.whisperflow.com/v1/transcribe'
  const apiKey = process.env.WHISPERFLOW_API_KEY || 'apf_ttx5vavwp115unxxtnrooh5v'

  if (!endpoint || !apiKey) {
    return {
      text: 'File transcription unavailable: WhisperFlow credentials missing.',
      confidence: 0.5
    }
  }

  try {
    const fs = await import('fs')
    const audioBuffer = fs.readFileSync(filePath)
    const base64Audio = audioBuffer.toString('base64')

    return await transcribeAudioChunk(base64Audio)
  } catch (error: any) {
    console.error('File transcription error:', error.message)
    return {
      text: 'File transcription failed.',
      confidence: 0
    }
  }
}
