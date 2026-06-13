from pydantic import BaseModel, Field, field_validator
from typing import List, Optional
from enum import Enum


class ExamType(str, Enum):
    NEET = "NEET"
    JEE = "JEE"
    UPSC = "UPSC"
    GATE = "GATE"
    CUET = "CUET"
    CAT = "CAT"
    BOARD = "BOARD"


class Mood(str, Enum):
    HAPPY = "happy"
    NEUTRAL = "neutral"
    SAD = "sad"
    ANXIOUS = "anxious"
    STRESSED = "stressed"
    MOTIVATED = "motivated"


class Distraction(str, Enum):
    SOCIAL_MEDIA = "social_media"
    PHONE = "phone"
    NOTIFICATIONS = "notifications"
    FAMILY = "family"
    FRIENDS = "friends"
    NONE = "none"


class Profile(BaseModel):
    name: str = Field(..., min_length=2, max_length=50)
    exam_type: ExamType
    target_date: Optional[str] = None
    preferred_language: str = Field(default="en", min_length=2, max_length=2)


class JournalRequest(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=100)
    journal_text: str = Field(..., min_length=1, max_length=5000)
    mood: Mood
    stress_level: int = Field(..., ge=1, le=10)
    sleep_hours: float = Field(..., ge=0, le=24)
    study_hours: float = Field(..., ge=0, le=24)
    distractions: Distraction


class MoodRequest(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=100)
    mood: Mood
    stress_level: int = Field(..., ge=1, le=10)


class ChatRequest(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=100)
    message: str = Field(..., min_length=1, max_length=2000)


class Trigger(BaseModel):
    type: str
    description: str


class Recommendation(BaseModel):
    type: str
    title: str
    content: str
    priority: int


class AnalyzeResponse(BaseModel):
    triggers: List[Trigger]
    recommendations: List[Recommendation]
    insights: List[str]


class ChatResponse(BaseModel):
    message: str
    is_safety_concern: bool = False
    safety_resources: Optional[List[str]] = None


class DashboardSummary(BaseModel):
    current_mood: str
    avg_stress_level: float
    avg_sleep_hours: float
    avg_study_hours: float
    common_triggers: List[str]
    recent_recommendations: List[Recommendation]
