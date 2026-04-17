from pydantic import BaseModel


class ScriptGenerateRequest(BaseModel):
    topic: str
    tone: str = "professional"
    duration_seconds: int = 90


class ScriptImproveRequest(BaseModel):
    script: str
    objective: str = "clarity"
