import pytest
from app.services.trigger_service import detect_triggers


def test_burnout_trigger_detection():
    triggers = detect_triggers(
        journal_text="I'm so tired and exhausted, can't go on",
        mood="stressed",
        stress_level=9,
        sleep_hours=7,
        distractions="none"
    )
    assert any(t.type == "burnout" for t in triggers)


def test_exam_anxiety_trigger_detection():
    triggers = detect_triggers(
        journal_text="I'm scared I'll fail NEET, so nervous",
        mood="anxious",
        stress_level=8,
        sleep_hours=6,
        distractions="none"
    )
    assert any(t.type == "exam_anxiety" for t in triggers)


def test_self_doubt_trigger_detection():
    triggers = detect_triggers(
        journal_text="I'm not good enough, everyone is better than me",
        mood="sad",
        stress_level=7,
        sleep_hours=7,
        distractions="none"
    )
    assert any(t.type == "self_doubt" for t in triggers)


def test_distraction_trigger_detection():
    triggers = detect_triggers(
        journal_text="I keep checking my phone and Instagram",
        mood="neutral",
        stress_level=5,
        sleep_hours=7,
        distractions="social_media"
    )
    assert any(t.type == "distraction" for t in triggers)


def test_sleep_issue_trigger_detection():
    triggers = detect_triggers(
        journal_text="Normal day",
        mood="neutral",
        stress_level=5,
        sleep_hours=4,
        distractions="none"
    )
    assert any(t.type == "sleep_issue" for t in triggers)


def test_food_craving_trigger_detection():
    triggers = detect_triggers(
        journal_text="I'm craving street food so badly",
        mood="neutral",
        stress_level=5,
        sleep_hours=7,
        distractions="none"
    )
    assert any(t.type == "food_craving" for t in triggers)
