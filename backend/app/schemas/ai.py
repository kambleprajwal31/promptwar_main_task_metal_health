from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Optional, Dict


class StressTrigger(BaseModel):
    trigger: str
    frequency: int
    severity: str


class EmotionalPattern(BaseModel):
    date: datetime
    dominant_mood: str
    stress_trend: float


class Recommendation(BaseModel):
    type: str
    content: str
    priority: int


class InsightResponse(BaseModel):
    stress_triggers: List[StressTrigger]
    emotional_patterns: List[EmotionalPattern]
    recommendations: List[Recommendation]


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)


class ChatResponse(BaseModel):
    response: str
    is_safety_concern: bool
    safety_resources: Optional[List[str]] = None
    disclaimer: Optional[str] = None


class DashboardSummary(BaseModel):
    avg_stress_level: float
    avg_sleep_hours: float
    avg_study_hours: float
    current_mood: str
    streak_days: int
    recent_insights: List[str]
