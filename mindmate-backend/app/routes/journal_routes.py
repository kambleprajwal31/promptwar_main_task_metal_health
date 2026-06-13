from fastapi import APIRouter
from app.models.schemas import JournalRequest, AnalyzeResponse
from app.services.trigger_service import detect_triggers
from app.services.recommendation_service import generate_recommendations
from app.services.dashboard_service import update_dashboard_data

router = APIRouter(prefix="/journal", tags=["journal"])

journals = []


@router.post("")
async def submit_journal(journal: JournalRequest):
    journals.append(journal.model_dump())
    return {"status": "success", "journal_id": len(journals)}


@router.post("/analyze")
async def analyze_journal(journal: JournalRequest):
    triggers = detect_triggers(
        journal_text=journal.journal_text,
        mood=journal.mood.value,
        stress_level=journal.stress_level,
        sleep_hours=journal.sleep_hours,
        distractions=journal.distractions.value
    )
    recommendations = generate_recommendations(triggers)
    insights = [
        "Your stress levels are a bit high. Take short breaks!",
        "Consider talking to someone you trust."
    ]

    # Update dashboard data
    update_dashboard_data(
        user_id=journal.user_id,
        mood=journal.mood.value,
        stress_level=journal.stress_level,
        sleep_hours=journal.sleep_hours,
        study_hours=journal.study_hours,
        triggers=triggers
    )

    return AnalyzeResponse(
        triggers=triggers,
        recommendations=recommendations,
        insights=insights
    )


@router.get("/{user_id}")
async def get_user_journals(user_id: str):
    user_journals = [j for j in journals if j["user_id"] == user_id]
    return {"journals": user_journals}
