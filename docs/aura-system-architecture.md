# AURA System Architecture

## Product Modules
- Landing experience: cinematic hero, pricing, testimonials, and AI visual preview.
- Authentication: signup/login/forgot/reset password plus onboarding route.
- Workspace: dashboard, live evaluation room, Trainer DNA analytics, and AI reports.
- Collaboration and governance: notifications, role-based access, report sharing, and admin controls.

## Frontend Architecture (React + Vite)
```
src/
  components/
    auth/
    layouts/
    ui/
    ui-custom/
  contexts/
  hooks/
  pages/
    landing/
    auth/
    dashboard/
    evaluation/
    trainer-dna/
    reports/
    settings/
  stores/
  types/
```

## Backend Architecture (Node + Express + Socket.IO + PostgreSQL)
```
backend/
  src/
    routes/
      auth-routes.ts
      evaluation-routes.ts
      report-routes.ts
    services/
      ai/
        whisperflow-service.ts
        llm-service.ts
        evaluation-engine.ts
    sockets/
      evaluation-socket.ts
    index.ts
  db/
    schema.sql
```

## REST API Examples
- `POST /api/auth/login` -> issue JWT and user profile.
- `POST /api/auth/signup` -> create account.
- `POST /api/evaluations/start` -> create live evaluation session.
- `GET /api/evaluations/history` -> fetch historical evaluation cards.
- `GET /api/reports` -> list generated reports.
- `POST /api/reports/:id/share` -> create shareable report link.

## Authentication Flow
```mermaid
flowchart LR
  A[Client Login] --> B[POST /api/auth/login]
  B --> C{Valid Credentials}
  C -- Yes --> D[Issue JWT]
  D --> E[Store token in client state]
  E --> F[Access protected routes]
  C -- No --> G[401 Unauthorized]
```

## WebSocket Live Evaluation Flow
```mermaid
flowchart TD
  A[Client starts meeting] --> B[Join socket room by sessionId]
  B --> C[Server emits evaluation:update]
  C --> D[Client updates confidence, engagement, pace]
  C --> E[Client appends transcript and insights]
  D --> F[Live dashboard panels refresh]
  E --> F
```

## AI Processing Pipeline
```mermaid
flowchart LR
  A[Webcam + Mic Input]
  --> B[Audio processing]
  --> C[Speech-to-text]
  --> D[NLP + semantic analysis]
  --> E[Emotion + confidence scoring]
  --> F[Engagement + pacing analysis]
  --> G[Recommendation engine]
  --> H[Realtime dashboard + reports]
```

## Real API Integration Strategy
- WhisperFlow handles real-time speech-to-text in `whisperflow-service.ts`.
- Free LLM API handles summary/recommendation generation in `llm-service.ts`.
- All secrets are loaded from backend environment variables and never hardcoded.

## PostgreSQL Data Model Summary
- Core entities: users, trainers, sessions, evaluations.
- Live artifacts: transcripts, ai_insights, session_logs.
- Output artifacts: reports and notifications.
- Long-term metrics: analytics table for trait/time-series trend aggregation.
- Full schema and indexes are defined in `backend/db/schema.sql`.

## Component Hierarchy
- Layout shell: `DashboardLayout` -> `DashboardSidebar` + `DashboardHeader`.
- Page nodes: Dashboard / Evaluation / Trainer DNA / Reports / Settings.
- Reusable system: shadcn-style UI primitives, contextual state providers, and Zustand stores.
- Real-time evaluation state: `useEvaluationStore` for controls, metrics, transcript, and insight stream.

## Production Deployment Notes
- Split deployments:
  - Frontend: Vite static bundle to CDN.
  - Backend: Node service behind reverse proxy.
  - Database: managed PostgreSQL.
- Add queue workers for heavy AI workloads (transcription, NLP, batch report rendering).
- Use object storage for recordings, transcript archives, and exported PDFs/CSVs.
- Add observability (structured logs, tracing, metrics) and secure secret management.
