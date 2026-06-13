from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional


class JournalBase(BaseModel):
    content: str = Field(..., min_length=1, max_length=5000)  # Prevent abuse


class JournalCreate(JournalBase):
    pass


class JournalUpdate(BaseModel):
    content: Optional[str] = None


class JournalResponse(JournalBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True
