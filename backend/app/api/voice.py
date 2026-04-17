from fastapi import APIRouter

from app.schemas.voice import GenerateVoiceRequest, TrainVoiceRequest, UploadSampleRequest

router = APIRouter(prefix="/voice", tags=["voice"])


@router.post("/upload-sample")
async def upload_sample(payload: UploadSampleRequest):
    return {
        "sample_id": "sample_mock_001",
        "status": "uploaded",
        "file_name": payload.file_name,
    }


@router.post("/train")
async def train_voice(payload: TrainVoiceRequest):
    return {
        "job_id": "train_job_mock_001",
        "status": "queued",
        "profile_name": payload.profile_name,
    }


@router.get("/profiles")
async def list_profiles():
    return {
        "items": [
            {"id": "voice_1", "name": "Narration Warm", "status": "ready"},
            {"id": "voice_2", "name": "Podcast Neutral", "status": "training"},
        ]
    }


@router.post("/generate")
async def generate_voice(payload: GenerateVoiceRequest):
    return {
        "audio_url": "https://cdn.example.com/audio/generated_mock.wav",
        "duration_seconds": max(2, len(payload.text.split()) // 2),
        "settings": {
            "pitch": payload.pitch,
            "speed": payload.speed,
            "tone": payload.tone,
        },
    }
