from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/studio", tags=["studio"])


class ExportRequest(BaseModel):
    project_id: str
    format: str = "mp4"
    include_audio_track: bool = True


@router.post("/export")
async def export_project(payload: ExportRequest):
    return {
        "export_id": "export_mock_001",
        "status": "processing",
        "format": payload.format,
        "download_url": "https://cdn.example.com/exports/export_mock_001.mp4",
    }
