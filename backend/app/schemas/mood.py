from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class MoodLogBase(BaseModel):
    mood: str = Field(..., pattern="^(happy|neutral|sad|anxious|stressed|motivated)$")
    stress_level: int = Field(..., ge=1, le=10)
    notes: Optional[str] = Field(None, max_length=1000)


class MoodLogCreate(MoodLogBase):
    pass


class MoodLogResponse(MoodLogBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class DailyLogBase(BaseModel):
    date: datetime
    sleep_hours: Optional[float] = Field(None, ge=0, le=24)
    sleep_quality: Optional[int] = Field(None, ge=1, le=5)
    study_hours: Optional[float] = Field(None, ge=0, le=24)
    distractions: Optional[str] = Field(None, max_length=500)
    physical_activity: Optional[str] = Field(None, max_length=500)
    environment_change: Optional[str] = Field(None, max_length=500)
    cravings_managed: Optional[str] = Field(None, max_length=500)


class DailyLogCreate(DailyLogBase):
    pass


class DailyLogResponse(DailyLogBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True
