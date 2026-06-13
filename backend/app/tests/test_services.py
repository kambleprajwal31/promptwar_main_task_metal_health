import pytest
from datetime import datetime, timedelta
from app.services.ai_service import (
    check_safety_concern,
    generate_chat_response,
    TRIGGER_KEYWORDS,
    SAFETY_KEYWORDS
)
from app.models.user import User
from app.models.mood import MoodLog, DailyLog
from app.models.journal import Journal
from app.services.ai_service import analyze_stress_triggers, generate_recommendations
from app.services.dashboard_service import get_dashboard_summary, calculate_streak


class TestSafetyFunctions:
    """Test safety-related functions for extreme distress"""

    def test_check_safety_concern_positive(self):
        """Test that safety concerns are detected correctly"""
        harmful_messages = [
            "I feel suicidal",
            "I want to kill myself",
            "I can't go on anymore",
            "I feel worthless and hopeless",
            "Maybe I'd be better off dead"
        ]
        for msg in harmful_messages:
            assert check_safety_concern(msg) is True

    def test_check_safety_concern_negative(self):
        """Test that normal messages don't trigger safety concerns"""
        normal_messages = [
            "I'm feeling stressed about NEET",
            "Tired of studying for JEE",
            "UPSC preparation is tough",
            "GATE exam is coming up",
            "Board exams are stressful"
        ]
        for msg in normal_messages:
            assert check_safety_concern(msg) is False

    def test_generate_safety_response(self):
        """Test that safety response includes resources and flag"""
        user_context = {"exam_type": "NEET", "language": "en"}
        response = generate_chat_response("I want to end it all", user_context)
        
        assert response["is_safety_concern"] is True
        assert "safety_resources" in response
        assert len(response["safety_resources"]) > 0
        assert any("AASRA" in res for res in response["safety_resources"])


class TestTriggerDetection:
    """Test stress trigger detection logic"""

    def test_trigger_keywords_defined(self):
        """Verify all required triggers are defined"""
        required_triggers = [
            "burnout", "exam anxiety", "self-doubt", "distraction",
            "sleep issue", "social comparison", "unhealthy unwinding habit", "food craving"
        ]
        for trigger in required_triggers:
            assert trigger in TRIGGER_KEYWORDS

    def test_analyze_stress_triggers(self, db_session, test_user):
        """Test that triggers are detected from mood logs and journals"""
        mood_log = MoodLog(
            user_id=test_user.id,
            mood="stressed",
            stress_level=9,
            notes="NEET exam makes me nervous and worried. I'm distracted by my phone. So tired and exhausted."
        )
        db_session.add(mood_log)
        
        journal = Journal(
            user_id=test_user.id,
            content="I slept only 4 hours. I feel stupid and not good enough compared to others. I was scrolling Instagram all night."
        )
        db_session.add(journal)
        db_session.commit()
        
        triggers = analyze_stress_triggers(db_session, test_user.id)
        
        trigger_names = [t.trigger for t in triggers]
        assert "exam anxiety" in trigger_names
        assert "distraction" in trigger_names
        assert "burnout" in trigger_names
        assert "sleep issue" in trigger_names
        assert "self-doubt" in trigger_names


class TestRecommendationGeneration:
    """Test personalized recommendation generation"""

    def test_generate_pomodoro_recommendation_high_stress(self, db_session, test_user):
        """Test Pomodoro recommendation when stress is high"""
        for i in range(3):
            mood_log = MoodLog(
                user_id=test_user.id,
                mood="stressed",
                stress_level=8,
                notes="JEE exam pressure"
            )
            db_session.add(mood_log)
        db_session.commit()
        
        recommendations = generate_recommendations(db_session, test_user.id)
        rec_types = [r.type for r in recommendations]
        
        assert "pomodoro" in rec_types
        pomodoro_rec = next(r for r in recommendations if r.type == "pomodoro")
        assert "50 minutes study" in pomodoro_rec.content
        assert "10 minutes break" in pomodoro_rec.content

    def test_generate_sleep_recommendation_low_sleep(self, db_session, test_user):
        """Test sleep recommendation when sleep hours are low"""
        for i in range(3):
            daily_log = DailyLog(
                user_id=test_user.id,
                date=datetime.utcnow() - timedelta(days=i),
                sleep_hours=5.0,
                study_hours=10.0
            )
            db_session.add(daily_log)
        db_session.commit()
        
        recommendations = generate_recommendations(db_session, test_user.id)
        rec_types = [r.type for r in recommendations]
        
        assert "sleep" in rec_types
        sleep_rec = next(r for r in recommendations if r.type == "sleep")
        assert "7-8 hours" in sleep_rec.content
        assert "phone away" in sleep_rec.content

    def test_generate_fun_time_recommendation_high_study(self, db_session, test_user):
        """Test guilt-free fun time recommendation when studying too much"""
        for i in range(3):
            daily_log = DailyLog(
                user_id=test_user.id,
                date=datetime.utcnow() - timedelta(days=i),
                sleep_hours=7.0,
                study_hours=12.0
            )
            db_session.add(daily_log)
        db_session.commit()
        
        recommendations = generate_recommendations(db_session, test_user.id)
        rec_types = [r.type for r in recommendations]
        
        assert "fun_time" in rec_types
        fun_rec = next(r for r in recommendations if r.type == "fun_time")
        assert "guilt-free fun time" in fun_rec.content
        assert "strict ending time" in fun_rec.content

    def test_all_recommendation_types_present(self, db_session, test_user):
        """Test that all recommendation types are available"""
        # Add some data to trigger recommendations
        mood_log = MoodLog(user_id=test_user.id, mood="stressed", stress_level=8, notes="NEET stress")
        daily_log = DailyLog(user_id=test_user.id, date=datetime.utcnow(), sleep_hours=5, study_hours=11)
        db_session.add_all([mood_log, daily_log])
        db_session.commit()
        
        recommendations = generate_recommendations(db_session, test_user.id)
        rec_types = [r.type for r in recommendations]
        
        # Check key recommendations
        expected_types = ["environment", "physical_exercise", "healthy_snacks", "audio_walk", "phone_away"]
        for rec_type in expected_types:
            assert any(rec_type in rt for rt in rec_types)


class TestDashboardFunctions:
    """Test dashboard summary and streak calculation"""

    def test_calculate_streak_empty(self, db_session, test_user):
        """Test streak calculation with no data"""
        assert calculate_streak(db_session, test_user.id) == 0

    def test_calculate_streak_one_day(self, db_session, test_user):
        """Test streak calculation with one entry today"""
        mood_log = MoodLog(
            user_id=test_user.id,
            mood="neutral",
            stress_level=5,
            created_at=datetime.utcnow()
        )
        db_session.add(mood_log)
        db_session.commit()
        assert calculate_streak(db_session, test_user.id) == 1

    def test_dashboard_summary(self, db_session, test_user):
        """Test complete dashboard summary generation"""
        mood_log = MoodLog(
            user_id=test_user.id,
            mood="stressed",
            stress_level=8
        )
        daily_log = DailyLog(
            user_id=test_user.id,
            date=datetime.utcnow(),
            sleep_hours=5.5,
            study_hours=10.5
        )
        db_session.add_all([mood_log, daily_log])
        db_session.commit()
        
        summary = get_dashboard_summary(db_session, test_user.id)
        
        assert summary.avg_stress_level > 0
        assert summary.avg_sleep_hours > 0
        assert summary.avg_study_hours > 0
        assert summary.current_mood == "stressed"
        assert isinstance(summary.recent_insights, list)


class TestChatResponses:
    """Test AI chat companion responses"""

    def test_chat_response_tired_triggers_pomodoro(self):
        """Test that tiredness triggers Pomodoro reminder"""
        user_context = {"exam_type": "JEE", "language": "en"}
        response = generate_chat_response("I'm so tired and exhausted from JEE preparation", user_context)
        
        assert response["is_safety_concern"] is False
        assert "Pomodoro" in response["response"] or "break" in response["response"]

    def test_chat_response_exam_anxiety(self):
        """Test that exam anxiety gets supportive response"""
        user_context = {"exam_type": "NEET", "language": "en"}
        response = generate_chat_response("I'm so nervous about NEET exam", user_context)
        
        assert response["is_safety_concern"] is False
        assert "anxiety" in response["response"].lower() or "nervous" in response["response"].lower()

    def test_chat_response_self_doubt(self):
        """Test that self-doubt gets encouraging response"""
        user_context = {"exam_type": "UPSC", "language": "en"}
        response = generate_chat_response("I'm not good enough for UPSC", user_context)
        
        assert response["is_safety_concern"] is False
        assert "capable" in response["response"].lower() or "doing your best" in response["response"].lower()

    def test_chat_response_indian_exams(self):
        """Test all Indian exam types are handled"""
        exams = ["NEET", "JEE", "UPSC", "GATE", "BOARD"]
        for exam in exams:
            user_context = {"exam_type": exam, "language": "en"}
            response = generate_chat_response(f"I'm preparing for {exam}", user_context)
            assert response["is_safety_concern"] is False
            assert len(response["response"]) > 0
