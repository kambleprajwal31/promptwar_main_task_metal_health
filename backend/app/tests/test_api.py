import pytest
from datetime import datetime


class TestAuthEndpoints:
    """Test user registration and authentication endpoints"""

    def test_register_user_success(self, client):
        """Test successful user registration"""
        response = client.post(
            "/register",
            json={
                "username": "jee_aspirant",
                "email": "jee@example.com",
                "password": "testpassword123",
                "exam_type": "JEE"
            }
        )
        assert response.status_code == 201
        data = response.json()
        assert data["username"] == "jee_aspirant"
        assert data["email"] == "jee@example.com"
        assert data["exam_type"] == "JEE"

    def test_register_user_existing_username(self, client, test_user):
        """Test registration with existing username fails"""
        response = client.post(
            "/register",
            json={
                "username": "neet_aspirant",
                "email": "new@example.com",
                "password": "testpassword123",
                "exam_type": "NEET"
            }
        )
        assert response.status_code == 400

    def test_login_success(self, client, test_user):
        """Test successful login returns access token"""
        response = client.post(
            "/token",
            data={"username": "neet_aspirant", "password": "testpassword123"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "access_token" in data
        assert data["token_type"] == "bearer"

    def test_login_invalid_credentials(self, client, test_user):
        """Test login with wrong password fails"""
        response = client.post(
            "/token",
            data={"username": "neet_aspirant", "password": "wrongpassword"}
        )
        assert response.status_code == 401


class TestJournalEndpoints:
    """Test journal submission and retrieval"""

    def test_create_journal_success(self, client, auth_headers, sample_journal_data):
        """Test successful journal creation"""
        response = client.post("/journals", json=sample_journal_data, headers=auth_headers)
        assert response.status_code == 201
        data = response.json()
        assert "content" in data
        assert "id" in data

    def test_create_journal_empty_content(self, client, auth_headers):
        """Test that empty journal content fails validation"""
        response = client.post("/journals", json={"content": ""}, headers=auth_headers)
        assert response.status_code == 422

    def test_create_journal_long_content(self, client, auth_headers):
        """Test that very long journal content is handled"""
        long_content = "NEET preparation is tough. " * 200  # ~4000 chars
        response = client.post("/journals", json={"content": long_content}, headers=auth_headers)
        assert response.status_code == 201

    def test_get_journals(self, client, auth_headers, test_user, db_session):
        """Test retrieving list of journals"""
        from app.models.journal import Journal
        journal = Journal(user_id=test_user.id, content="UPSC study journal entry")
        db_session.add(journal)
        db_session.commit()
        
        response = client.get("/journals", headers=auth_headers)
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) >= 1

    def test_create_journal_unauthorized(self, client, sample_journal_data):
        """Test that unauthenticated journal creation fails"""
        response = client.post("/journals", json=sample_journal_data)
        assert response.status_code == 401


class TestMoodLogEndpoints:
    """Test mood log submission"""

    def test_create_mood_log_success(self, client, auth_headers, sample_mood_data):
        """Test successful mood log creation"""
        response = client.post("/logs/mood", json=sample_mood_data, headers=auth_headers)
        assert response.status_code == 201
        data = response.json()
        assert data["mood"] == "stressed"
        assert data["stress_level"] == 8

    def test_create_mood_log_invalid_mood(self, client, auth_headers):
        """Test that invalid mood value fails validation"""
        response = client.post(
            "/logs/mood",
            json={"mood": "invalid_mood", "stress_level": 5},
            headers=auth_headers
        )
        assert response.status_code == 422

    def test_create_mood_log_invalid_stress_level(self, client, auth_headers):
        """Test that stress level out of range fails validation"""
        response = client.post(
            "/logs/mood",
            json={"mood": "neutral", "stress_level": 15},
            headers=auth_headers
        )
        assert response.status_code == 422

    def test_create_daily_log_success(self, client, auth_headers, sample_daily_log_data):
        """Test successful daily log creation"""
        response = client.post("/logs/daily", json=sample_daily_log_data, headers=auth_headers)
        assert response.status_code == 201
        data = response.json()
        assert data["sleep_hours"] == 5.0
        assert data["study_hours"] == 12.0

    def test_create_daily_log_invalid_sleep_hours(self, client, auth_headers):
        """Test invalid sleep hours validation"""
        response = client.post(
            "/logs/daily",
            json={"date": datetime.utcnow().isoformat(), "sleep_hours": 25, "study_hours": 8},
            headers=auth_headers
        )
        assert response.status_code == 422

    def test_get_mood_logs(self, client, auth_headers, test_user, db_session):
        """Test retrieving mood logs"""
        from app.models.mood import MoodLog
        mood_log = MoodLog(user_id=test_user.id, mood="motivated", stress_level=3)
        db_session.add(mood_log)
        db_session.commit()
        
        response = client.get("/logs/mood", headers=auth_headers)
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)


class TestAIEndpoints:
    """Test AI insights and chat endpoints"""

    def test_get_insights(self, client, auth_headers, test_user, db_session):
        """Test getting insights, triggers, and recommendations"""
        from app.models.mood import MoodLog, DailyLog
        from datetime import timedelta
        
        for i in range(3):
            mood = MoodLog(
                user_id=test_user.id,
                mood="stressed",
                stress_level=8,
                notes=f"GATE exam day {i} - very nervous and distracted",
                created_at=datetime.utcnow() - timedelta(days=i)
            )
            daily = DailyLog(
                user_id=test_user.id,
                date=datetime.utcnow() - timedelta(days=i),
                sleep_hours=5.5,
                study_hours=11
            )
            db_session.add_all([mood, daily])
        db_session.commit()
        
        response = client.get("/ai/insights", headers=auth_headers)
        assert response.status_code == 200
        data = response.json()
        assert "stress_triggers" in data
        assert "emotional_patterns" in data
        assert "recommendations" in data

    def test_get_dashboard(self, client, auth_headers, test_user, db_session):
        """Test getting dashboard summary"""
        from app.models.mood import MoodLog, DailyLog
        mood = MoodLog(user_id=test_user.id, mood="stressed", stress_level=7)
        daily = DailyLog(
            user_id=test_user.id,
            date=datetime.utcnow(),
            sleep_hours=6,
            study_hours=10
        )
        db_session.add_all([mood, daily])
        db_session.commit()
        
        response = client.get("/ai/dashboard", headers=auth_headers)
        assert response.status_code == 200
        data = response.json()
        assert "avg_stress_level" in data
        assert "avg_sleep_hours" in data
        assert "avg_study_hours" in data
        assert "current_mood" in data
        assert "streak_days" in data
        assert "recent_insights" in data

    def test_chat_normal_message(self, client, auth_headers):
        """Test normal chat message gets response"""
        response = client.post(
            "/ai/chat",
            json={"message": "I'm preparing for JEE and feeling stressed"},
            headers=auth_headers
        )
        assert response.status_code == 200
        data = response.json()
        assert "response" in data
        assert len(data["response"]) > 0
        assert data["is_safety_concern"] is False

    def test_chat_safety_concern(self, client, auth_headers):
        """Test safety concern message triggers appropriate response"""
        response = client.post(
            "/ai/chat",
            json={"message": "I feel suicidal and can't go on"},
            headers=auth_headers
        )
        assert response.status_code == 200
        data = response.json()
        assert data["is_safety_concern"] is True
        assert "safety_resources" in data
        assert len(data["safety_resources"]) > 0

    def test_chat_empty_message(self, client, auth_headers):
        """Test empty chat message fails validation"""
        response = client.post("/ai/chat", json={"message": ""}, headers=auth_headers)
        assert response.status_code == 422

    def test_chat_long_message(self, client, auth_headers):
        """Test very long chat message is handled"""
        long_message = "I'm preparing for NEET. " * 100  # ~1500 chars
        response = client.post("/ai/chat", json={"message": long_message}, headers=auth_headers)
        assert response.status_code == 200


class TestIndianExamScenarios:
    """Test scenarios specific to Indian exam aspirants"""

    @pytest.mark.parametrize("exam_type", ["NEET", "JEE", "UPSC", "GATE", "BOARD"])
    def test_all_exam_types_supported(self, client, exam_type):
        """Test that all Indian exam types can be registered"""
        response = client.post(
            "/register",
            json={
                "username": f"user_{exam_type.lower()}",
                "email": f"{exam_type.lower()}@example.com",
                "password": "testpassword123",
                "exam_type": exam_type
            }
        )
        assert response.status_code == 201
        assert response.json()["exam_type"] == exam_type

    def test_neet_specific_journal(self, client, auth_headers):
        """Test NEET-specific journal entry"""
        response = client.post(
            "/journals",
            json={"content": "Studied Biology for NEET. Covered human physiology. Feeling nervous about upcoming mock test. Was distracted by phone. Ate some street food later."},
            headers=auth_headers
        )
        assert response.status_code == 201

    def test_jee_specific_mood_log(self, client, auth_headers):
        """Test JEE-specific mood log"""
        response = client.post(
            "/logs/mood",
            json={
                "mood": "stressed",
                "stress_level": 9,
                "notes": "JEE Advanced is in 2 weeks. Tired of solving physics problems. Exhausted and drained."
            },
            headers=auth_headers
        )
        assert response.status_code == 201

    def test_upsc_specific_chat(self, client, auth_headers):
        """Test UPSC-specific chat interaction"""
        response = client.post(
            "/ai/chat",
            json={"message": "UPSC preparation feels overwhelming. I'm comparing myself to others and feel inferior."},
            headers=auth_headers
        )
        assert response.status_code == 200
        data = response.json()
        assert data["is_safety_concern"] is False
        assert len(data["response"]) > 0

    def test_gate_specific_daily_log(self, client, auth_headers):
        """Test GATE-specific daily log"""
        response = client.post(
            "/logs/daily",
            json={
                "date": datetime.utcnow().isoformat(),
                "sleep_hours": 5,
                "sleep_quality": 2,
                "study_hours": 13,
                "distractions": "YouTube, Instagram",
                "physical_activity": "No exercise",
                "environment_change": "Stuck in my room all day",
                "cravings_managed": "Ate a lot of junk food"
            },
            headers=auth_headers
        )
        assert response.status_code == 201
