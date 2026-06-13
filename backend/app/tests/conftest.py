import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from fastapi.testclient import TestClient
from app.core.database import Base, get_db
from app.main import app
from app.models.user import User
from app.services.user_service import get_password_hash
from datetime import datetime, timedelta


@pytest.fixture(scope="function")
def db_session():
    engine = create_engine("sqlite:///./test_mental_wellness.db")
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture(scope="function")
def test_user(db_session):
    user = User(
        username="neet_aspirant",
        email="neet@example.com",
        hashed_password=get_password_hash("testpassword123"),
        exam_type="NEET",
        language="en"
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)
    return user


@pytest.fixture(scope="function")
def auth_headers(client, test_user):
    response = client.post(
        "/token",
        data={"username": "neet_aspirant", "password": "testpassword123"}
    )
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


@pytest.fixture
def sample_journal_data():
    return {
        "content": "Today I studied Biology for NEET. Feeling stressed about upcoming exam. I slept only 5 hours last night. I was distracted by my phone many times."
    }


@pytest.fixture
def sample_mood_data():
    return {
        "mood": "stressed",
        "stress_level": 8,
        "notes": "NEET exam pressure is high. Tired and exhausted."
    }


@pytest.fixture
def sample_daily_log_data():
    return {
        "date": datetime.utcnow().isoformat(),
        "sleep_hours": 5.0,
        "sleep_quality": 3,
        "study_hours": 12.0,
        "distractions": "Phone, Instagram, YouTube",
        "physical_activity": "None",
        "environment_change": "None",
        "cravings_managed": "Ate street food, couldn't resist"
    }
