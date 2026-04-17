from fastapi import APIRouter

from app.schemas.assistant import ScriptGenerateRequest, ScriptImproveRequest

router = APIRouter(prefix="/assistant", tags=["assistant"])


@router.post("/script-generate")
async def script_generate(payload: ScriptGenerateRequest):
    return {
        "title": f"{payload.topic} - AI Draft",
        "script": (
            f"Today we are exploring {payload.topic}. "
            "We will cover the key ideas, practical examples, and clear next steps."
        ),
        "tone": payload.tone,
        "estimated_duration_seconds": payload.duration_seconds,
    }


@router.post("/script-improve")
async def script_improve(payload: ScriptImproveRequest):
    return {
        "improved_script": payload.script + "\n\n[AI Suggestion] Add a pause before the final call to action.",
        "highlights": ["clarity", payload.objective, "emphasis"],
    }
