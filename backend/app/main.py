from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.assistant import router as assistant_router
from app.api.studio import router as studio_router
from app.api.teleprompter import router as teleprompter_router
from app.api.voice import router as voice_router

app = FastAPI(
    title="Voice Cloning with Teleprompter API",
    version="0.1.0",
    description="Placeholder backend for voice cloning, teleprompter, and AI assistant workflows.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return {"status": "ok"}


app.include_router(voice_router, prefix="/api/v1")
app.include_router(teleprompter_router, prefix="/api/v1")
app.include_router(studio_router, prefix="/api/v1")
app.include_router(assistant_router, prefix="/api/v1")
