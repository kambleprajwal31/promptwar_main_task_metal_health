from fastapi import APIRouter
from app.models.schemas import MoodRequest

router = APIRouter(prefix="/mood", tags=["mood"])

mood_logs = []


@router.post("")
async def submit_mood_log(mood: MoodRequest):
    mood_logs.append(mood.model_dump())
    return {"status": "success", "log_id": len(mood_logs)}


@router.get("/{user_id}")
async def get_user_mood_logs(user_id: str):
    user_logs = [m for m in mood_logs if m["user_id"] == user_id]
    return {"mood_logs": user_logs}
