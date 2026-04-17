from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/teleprompter", tags=["teleprompter"])


class ScriptRequest(BaseModel):
    title: str
    content: str


class AnalyzeRequest(BaseModel):
    content: str


@router.post("/script")
async def save_script(payload: ScriptRequest):
    return {"script_id": "script_mock_001", "title": payload.title, "status": "saved"}


@router.post("/analyze")
async def analyze_script(payload: AnalyzeRequest):
    words = len(payload.content.split())
    return {
        "word_count": words,
        "suggested_scroll_speed_wpm": 130,
        "detected_pauses": ["Sentence end", "Comma clusters"],
    }
