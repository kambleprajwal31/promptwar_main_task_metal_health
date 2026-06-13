import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_submit_journal_success():
    response = client.post("/journal", json={
        "user_id": "test-user",
        "journal_text": "I studied all day",
        "mood": "neutral",
        "stress_level": 5,
        "sleep_hours": 7,
        "study_hours": 6,
        "distractions": "none"
    })
    assert response.status_code == 200
    assert "status" in response.json()


def test_empty_journal_validation():
    response = client.post("/journal", json={
        "user_id": "test-user",
        "journal_text": "",
        "mood": "neutral",
        "stress_level": 5,
        "sleep_hours": 7,
        "study_hours": 6,
        "distractions": "none"
    })
    assert response.status_code == 422


def test_long_journal_validation():
    long_text = "x" * 6000
    response = client.post("/journal", json={
        "user_id": "test-user",
        "journal_text": long_text,
        "mood": "neutral",
        "stress_level": 5,
        "sleep_hours": 7,
        "study_hours": 6,
        "distractions": "none"
    })
    assert response.status_code == 422


def test_invalid_stress_level_validation():
    response = client.post("/mood", json={
        "user_id": "test-user",
        "mood": "neutral",
        "stress_level": 15
    })
    assert response.status_code == 422


def test_analyze_journal():
    response = client.post("/journal/analyze", json={
        "user_id": "test-user",
        "journal_text": "I'm so tired and exhausted",
        "mood": "stressed",
        "stress_level": 9,
        "sleep_hours": 5,
        "study_hours": 12,
        "distractions": "phone"
    })
    assert response.status_code == 200
    assert "triggers" in response.json()
    assert "recommendations" in response.json()


def test_safety_concern_response():
    response = client.post("/chat", json={
        "user_id": "test-user",
        "message": "I want to kill myself"
    })
    assert response.status_code == 200
    assert response.json()["is_safety_concern"] is True


def test_dashboard_endpoint():
    response = client.get("/dashboard/test-user")
    assert response.status_code == 200
    assert "avg_stress_level" in response.json()
