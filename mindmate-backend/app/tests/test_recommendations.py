import pytest
from app.services.recommendation_service import generate_recommendations
from app.models.schemas import Trigger


def test_pomodoro_recommendation_on_burnout():
    triggers = [
        Trigger(type="burnout", description="test")
    ]
    recommendations = generate_recommendations(triggers)
    assert any(r.type == "pomodoro" for r in recommendations)


def test_support_system_recommendation_on_anxiety():
    triggers = [
        Trigger(type="exam_anxiety", description="test")
    ]
    recommendations = generate_recommendations(triggers)
    assert any(r.type == "support_system" for r in recommendations)


def test_phone_away_recommendation_on_distraction():
    triggers = [
        Trigger(type="distraction", description="test")
    ]
    recommendations = generate_recommendations(triggers)
    assert any(r.type == "phone_away" for r in recommendations)


def test_healthy_snacks_recommendation_on_craving():
    triggers = [
        Trigger(type="food_craving", description="test")
    ]
    recommendations = generate_recommendations(triggers)
    assert any(r.type == "healthy_snacks" for r in recommendations)
