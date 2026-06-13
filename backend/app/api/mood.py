from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.mood import MoodLogCreate, MoodLogResponse, DailyLogCreate, DailyLogResponse
from app.services.mood_service import create_mood_log, get_mood_logs_by_user, create_daily_log, get_daily_logs_by_user

router = APIRouter(prefix="/logs", tags=["Mood & Daily Logs"])


@router.post("/mood", response_model=MoodLogResponse, status_code=status.HTTP_201_CREATED)
def create_new_mood_log(mood_log: MoodLogCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return create_mood_log(db=db, mood_log=mood_log, user_id=current_user.id)


@router.get("/mood", response_model=List[MoodLogResponse])
def read_mood_logs(days: int = 30, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_mood_logs_by_user(db=db, user_id=current_user.id, days=days)


@router.post("/daily", response_model=DailyLogResponse, status_code=status.HTTP_201_CREATED)
def create_new_daily_log(daily_log: DailyLogCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return create_daily_log(db=db, daily_log=daily_log, user_id=current_user.id)


@router.get("/daily", response_model=List[DailyLogResponse])
def read_daily_logs(days: int = 30, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_daily_logs_by_user(db=db, user_id=current_user.id, days=days)
