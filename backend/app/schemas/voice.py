from pydantic import BaseModel, Field


class UploadSampleRequest(BaseModel):
    file_name: str = Field(..., examples=["sample_01.wav"])
    format: str = Field(default="wav")


class TrainVoiceRequest(BaseModel):
    profile_name: str
    sample_ids: list[str]
    provider: str = Field(default="placeholder")


class GenerateVoiceRequest(BaseModel):
    profile_id: str
    text: str
    pitch: int = Field(default=0, ge=-12, le=12)
    speed: float = Field(default=1.0, ge=0.5, le=2.0)
    tone: str = Field(default="natural")
