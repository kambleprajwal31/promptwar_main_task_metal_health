from sqlalchemy.orm import Session
from sqlalchemy import desc, func
from typing import List, Optional
from datetime import datetime, timedelta
from app.models.mood import MoodLog, DailyLog
from app.schemas.mood import MoodLogCreate, DailyLogCreate


def create_mood_log(db: Session, mood_log: MoodLogCreate, user_id: int) -> MoodLog:
    db_mood = MoodLog(
        mood=mood_log.mood,
        stress_level=mood_log.stress_level,
        notes=mood_log.notes,
        user_id=user_id
    )
    db.add(db_mood)
    db.commit()
    db.refresh(db_mood)
    return db_mood


def get_mood_logs_by_user(db: Session, user_id: int, days: int = 30) -> List[MoodLog]:
    cutoff = datetime.utcnow() - timedelta(days=days)
    return db.query(MoodLog).filter(MoodLog.user_id == user_id, MoodLog.created_at >= cutoff).order_by(desc(MoodLog.created_at)).all()


def create_daily_log(db: Session, daily_log: DailyLogCreate, user_id: int) -> DailyLog:
    db_daily = DailyLog(
        date=daily_log.date,
        sleep_hours=daily_log.sleep_hours,
        sleep_quality=daily_log.sleep_quality,
        study_hours=daily_log.study_hours,
        distractions=daily_log.distractions,
        physical_activity=daily_log.physical_activity,
        environment_change=daily_log.environment_change,
        cravings_managed=daily_log.cravings_managed,
        user_id=user_id
    )
    db.add(db_daily)
    db.commit()
    db.refresh(db_daily)
    return db_daily


def get_daily_logs_by_user(db: Session, user_id: int, days: int = 30) -> List[DailyLog]:
    cutoff = datetime.utcnow() - timedelta(days=days)
    return db.query(DailyLog).filter(DailyLog.user_id == user_id, DailyLog.date >= cutoff).order_by(desc(DailyLog.date)).all()


def get_current_mood(db: Session, user_id: int) -> Optional[MoodLog]:
    return db.query(MoodLog).filter(MoodLog.user_id == user_id).order_by(desc(MoodLog.created_at)).first()
