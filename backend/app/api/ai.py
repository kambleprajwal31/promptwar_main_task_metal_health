from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.ai import InsightResponse, ChatRequest, ChatResponse
from app.services.ai_service import get_insights, generate_chat_response, AI_SAFETY_POLICY
from app.services.dashboard_service import get_dashboard_summary
from app.schemas.ai import DashboardSummary

router = APIRouter(prefix="/ai", tags=["AI & Insights"])


@router.get("/insights", response_model=InsightResponse)
def get_ai_insights(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_insights(db=db, user_id=current_user.id)


@router.post("/chat", response_model=ChatResponse)
def chat_with_ai(chat_request: ChatRequest, current_user: User = Depends(get_current_user)):
    user_context = {
        "exam_type": current_user.exam_type,
        "language": current_user.language
    }
    return generate_chat_response(message=chat_request.message, user_context=user_context)


@router.get("/dashboard", response_model=DashboardSummary)
def get_dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_dashboard_summary(db=db, user_id=current_user.id)


@router.get("/safety-policy")
def get_safety_policy():
    """Get the AI companion safety policy and medical disclaimer"""
    return {"safety_policy": AI_SAFETY_POLICY}
