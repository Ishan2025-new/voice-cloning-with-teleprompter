# Voice Cloning with Teleprompter

A bootcamp-level, production-minded mobile app blueprint that combines AI voice cloning, a studio-grade teleprompter, and a recording studio workflow for creators, educators, and professionals.

## Project Structure

- `docs/` – product, UX, and deployment design artifacts
- `frontend/` – React Native (Expo + TypeScript) app scaffold
- `backend/` – FastAPI scaffold with placeholder voice-processing APIs

## Quick Start (Scaffold)

### Frontend

```bash
cd frontend
npm install
npm run start
```

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Design Goals

- Minimal, modern UI with card-based layout and smooth motion
- Beginner-friendly navigation and low cognitive load
- Scalable modular architecture (feature-first)
- Real-world deployability with cloud-first storage and API-first AI integration

See `docs/product_spec.md` for complete feature, architecture, and deployment design.
