# Product Specification: Voice Cloning with Teleprompter

## 1) Product Vision

**Voice Cloning with Teleprompter** is a mobile-first AI content studio where users can clone their voice, generate polished speech from text, and record content while reading synchronized teleprompter scripts.

### Target Users
- **Content creators**: YouTube, TikTok, podcast, reels
- **Educators**: lessons, explainer videos, micro-learning
- **Professionals**: training videos, pitches, internal comms

## 2) Core User Problems

- Re-recording voiceovers is slow and inconsistent
- Reading from notes while recording leads to poor eye contact and mistakes
- Existing workflows split teleprompter, voice, and recording into separate tools

## 3) Core Features

### A. Voice Cloning Module
- Record or upload voice samples (WAV/MP3/M4A)
- Submit sample set to training pipeline
- Manage multiple saved voice profiles
- Convert text → speech using selected profile
- Voice tuning controls: pitch, speed, tone/energy

### B. Teleprompter System
- Rich script editor (headings, bullets, emphasis)
- Adjustable auto-scroll speed
- Auto-scroll synchronization with generated speech duration
- Typography controls: font size, line height, alignment
- Display controls: background opacity/theme and mirror mode

### C. Recording Studio
- Camera + teleprompter overlay recording
- Optional real-time playback with cloned voice track
- Background noise reduction toggle
- Export presets: video (MP4, MOV) and audio (WAV, MP3)

### D. AI Assistant
- Topic-based script generation prompt
- Improvement suggestions (clarity, pacing, call-to-action)
- Smart pause + emphasis detection for script readability

### E. User Dashboard
- Recent projects
- Saved scripts and voice profiles
- Usage analytics: recordings count, generated minutes, profile usage

## 4) UX/UI System

### Navigation
Bottom tab bar with 4 tabs:
1. **Home**
2. **Teleprompter**
3. **Voice Lab**
4. **Profile**

### Screens
1. Splash (subtle brand animation)
2. Onboarding (3–4 slides)
3. Login/Signup
4. Home Dashboard
5. Voice Cloning
6. Teleprompter
7. Recording Studio
8. Settings/Profile

### Visual Language
- Minimal, clean, card-based layout
- Inter / SF Pro style typography
- Dark + light mode
- Motion patterns: spring transitions, subtle scale/fade micro-interactions
- Optional glassmorphism for elevated cards in dark mode

## 5) Technical Architecture (Bootcamp Production Approach)

### Frontend (React Native + Expo + TypeScript)
- `React Navigation` for tab + stack flows
- `Context` or `Zustand` for app/session state
- `React Query` for API caching/retry
- Feature modules:
  - `voice-lab/`
  - `teleprompter/`
  - `studio/`
  - `assistant/`

### Backend (FastAPI)
- API-first service boundaries
- Auth (JWT placeholder)
- Async task interface for long-running voice model training
- OpenAPI docs for frontend integration

### AI Layer
- Adapter architecture supports:
  - Third-party APIs (e.g., ElevenLabs)
  - Self-hosted pipeline (Tacotron/VITS style)
- Queueable tasks: train model, generate speech, denoise

### Data Layer
- PostgreSQL (metadata)
- Object storage (S3/Firebase Storage) for media files
- Redis (optional) for queue and caching

## 6) Placeholder API Contract

### Voice
- `POST /api/v1/voice/upload-sample`
- `POST /api/v1/voice/train`
- `GET /api/v1/voice/profiles`
- `POST /api/v1/voice/generate`

### Teleprompter
- `POST /api/v1/teleprompter/script`
- `POST /api/v1/teleprompter/analyze`

### Studio
- `POST /api/v1/studio/export`

### Assistant
- `POST /api/v1/assistant/script-generate`
- `POST /api/v1/assistant/script-improve`

## 7) Performance & Latency Strategy

- Stream uploads with resumable chunks
- Pre-signed URLs for direct cloud uploads
- Cache generated speech metadata and waveform previews
- Warm-up AI model endpoints where possible
- Client-side optimistic UI for training job states

## 8) Security & Privacy

- Signed URLs + scoped auth tokens
- Explicit consent before voice model training
- User-level model isolation and access control
- Optional retention policy for raw voice samples

## 9) Scalability Roadmap

Phase 1 (MVP):
- Basic voice profiles, teleprompter, recording export, AI script generation

Phase 2:
- Team collaboration, shared templates, voice model versioning

Phase 3:
- Real-time co-pilot coaching and multilingual voice cloning
