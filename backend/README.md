# AURA Backend Setup

## 1) Install
```bash
npm install
```

## 2) Configure environment
Copy `.env.example` to `.env` and set:
- `WHISPERFLOW_API_URL`
- `WHISPERFLOW_API_KEY`
- `FREE_LLM_API_URL`
- `FREE_LLM_API_KEY`
- `JWT_SECRET`

Never commit real API keys to git.

## 3) Run
```bash
npm run dev
```

## Realtime AI flow
- Client sends `evaluation:audio_chunk` over Socket.IO.
- Backend transcribes audio via WhisperFlow.
- Backend analyzes transcript via LLM API.
- Backend emits `evaluation:transcript` and `evaluation:insight`.
