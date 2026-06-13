from fastapi import APIRouter
from app.models.schemas import DashboardSummary
from app.services.dashboard_service import get_dashboard_summary

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/{user_id}", response_model=DashboardSummary)
async def get_dashboard(user_id: str):
    return get_dashboard_summary(user_id)
