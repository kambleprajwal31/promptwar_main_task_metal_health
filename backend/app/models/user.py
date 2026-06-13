from sqlalchemy import Column, Integer, String, DateTime, Enum, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base
import enum


class ExamType(str, enum.Enum):
    NEET = "NEET"
    JEE = "JEE"
    CUET = "CUET"
    CAT = "CAT"
    GATE = "GATE"
    UPSC = "UPSC"
    BOARD = "BOARD"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    exam_type = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    language = Column(String, default="en")

    journals = relationship("Journal", back_populates="owner", cascade="all, delete-orphan")
    mood_logs = relationship("MoodLog", back_populates="owner", cascade="all, delete-orphan")
    daily_logs = relationship("DailyLog", back_populates="owner", cascade="all, delete-orphan")
