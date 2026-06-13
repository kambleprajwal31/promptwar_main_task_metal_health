from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional
from datetime import datetime, timedelta
from app.models.mood import MoodLog, DailyLog
from app.schemas.ai import DashboardSummary


def get_dashboard_summary(db: Session, user_id: int) -> DashboardSummary:
    cutoff = datetime.utcnow() - timedelta(days=30)
    
    mood_logs = db.query(MoodLog).filter(MoodLog.user_id == user_id, MoodLog.created_at >= cutoff).all()
    daily_logs = db.query(DailyLog).filter(DailyLog.user_id == user_id, DailyLog.date >= cutoff).all()
    
    avg_stress = sum(ml.stress_level for ml in mood_logs) / len(mood_logs) if mood_logs else 0
    avg_sleep = sum(dl.sleep_hours for dl in daily_logs if dl.sleep_hours) / len([dl for dl in daily_logs if dl.sleep_hours]) if daily_logs else 0
    avg_study = sum(dl.study_hours for dl in daily_logs if dl.study_hours) / len([dl for dl in daily_logs if dl.study_hours]) if daily_logs else 0
    
    current_mood = mood_logs[0].mood if mood_logs else "neutral"
    
    streak_days = calculate_streak(db, user_id)
    
    recent_insights = []
    if avg_stress > 7:
        recent_insights.append("Your stress levels are high - consider taking more breaks")
    if avg_sleep < 6:
        recent_insights.append("You're not getting enough sleep - aim for 7-8 hours")
    if avg_study > 10:
        recent_insights.append("You're studying a lot - don't forget to take time off")
    
    return DashboardSummary(
        avg_stress_level=round(avg_stress, 1),
        avg_sleep_hours=round(avg_sleep, 1),
        avg_study_hours=round(avg_study, 1),
        current_mood=current_mood,
        streak_days=streak_days,
        recent_insights=recent_insights
    )


def calculate_streak(db: Session, user_id: int) -> int:
    cutoff = datetime.utcnow() - timedelta(days=365)
    mood_logs = db.query(MoodLog).filter(MoodLog.user_id == user_id, MoodLog.created_at >= cutoff).order_by(MoodLog.created_at.desc()).all()
    
    if not mood_logs:
        return 0
    
    streak = 0
    current_date = datetime.utcnow().date()
    
    for ml in mood_logs:
        log_date = ml.created_at.date()
        if log_date == current_date:
            streak += 1
            current_date -= timedelta(days=1)
        elif log_date == current_date - timedelta(days=1):
            streak += 1
            current_date = log_date
        else:
            break
    
    return streak
