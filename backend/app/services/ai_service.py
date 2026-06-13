from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime, timedelta
from collections import defaultdict
from app.models.mood import MoodLog, DailyLog
from app.models.journal import Journal
from app.schemas.ai import StressTrigger, EmotionalPattern, Recommendation, InsightResponse
import random


# ------------------------------
# 🚨 SAFETY CONFIGURATION
# ------------------------------

SAFETY_KEYWORDS = [
    # Suicide & self-harm
    "suicide", "kill myself", "end it all", "end my life", "want to die",
    "worthless", "no reason to live", "can't go on", "give up", "hopeless",
    "better off dead", "self harm", "cut myself", "hurt myself",
    # Severe distress
    "can't handle this", "breaking down", "cannot cope", "crisis"
]

SAFETY_RESOURCES = [
    "Call AASRA Helpline (24/7): 9820466726",
    "Call iCall Helpline: 9152987821",
    "Call Vandrevala Foundation: 1860-2662-345",
    "Reach out to a trusted friend or family member immediately",
    "Contact your school/college counselor right away"
]

SAFETY_RESPONSE = """I'm really concerned about what you're saying. Please know that you're not alone, and help is available.

Please reach out to someone you trust immediately, or contact one of these helplines:
"""

MEDICAL_DISCLAIMER = """
⚠️ IMPORTANT: This app is for wellness support only and is NOT a substitute for professional mental health care, diagnosis, or treatment. If you're struggling, please talk to a qualified mental health professional.
"""


# ------------------------------
# 🎯 TRIGGER DETECTION
# ------------------------------

TRIGGER_KEYWORDS = {
    "burnout": ["tired", "exhausted", "drained", "can't study", "no motivation", "fed up"],
    "exam anxiety": ["exam", "test", "nervous", "worried", "scared", "fear", "tension"],
    "self-doubt": ["not good enough", "stupid", "dumb", "can't do this", "failure", "inferior"],
    "distraction": ["phone", "social media", "instagram", "youtube", "can't focus", "distracted"],
    "sleep issue": ["sleep", "insomnia", "tired", "slept late", "not slept", "sleeping less"],
    "social comparison": ["others", "everyone else", "better than me", "ahead of me", "comparing"],
    "unhealthy unwinding habit": ["binge watch", "scrolling", "gaming all night", "netflix"],
    "food craving": ["junk food", "street food", "chips", "cold drink", "craving", "eating unhealthy"]
}


# ------------------------------
# 🔍 TRIGGER & PATTERN ANALYSIS
# ------------------------------

def analyze_stress_triggers(db: Session, user_id: int) -> List[StressTrigger]:
    cutoff = datetime.utcnow() - timedelta(days=30)
    mood_logs = db.query(MoodLog).filter(MoodLog.user_id == user_id, MoodLog.created_at >= cutoff).all()
    daily_logs = db.query(DailyLog).filter(DailyLog.user_id == user_id, DailyLog.date >= cutoff).all()
    journals = db.query(Journal).filter(Journal.user_id == user_id, Journal.created_at >= cutoff).all()
    
    triggers = defaultdict(lambda: {"count": 0, "total_stress": 0})
    
    for ml in mood_logs:
        text = (ml.notes or "").lower()
        stress_level = ml.stress_level
        
        for trigger_name, keywords in TRIGGER_KEYWORDS.items():
            if any(keyword in text for keyword in keywords):
                triggers[trigger_name]["count"] += 1
                triggers[trigger_name]["total_stress"] += stress_level
    
    for dl in daily_logs:
        text = (dl.distractions or "") + " " + (dl.physical_activity or "") + " " + (dl.cravings_managed or "")
        text = text.lower()
        
        for trigger_name, keywords in TRIGGER_KEYWORDS.items():
            if any(keyword in text for keyword in keywords):
                triggers[trigger_name]["count"] += 1
                triggers[trigger_name]["total_stress"] += 5
    
    for j in journals:
        text = j.content.lower()
        
        for trigger_name, keywords in TRIGGER_KEYWORDS.items():
            if any(keyword in text for keyword in keywords):
                triggers[trigger_name]["count"] += 1
                triggers[trigger_name]["total_stress"] += 6
    
    trigger_list = []
    for trigger, data in triggers.items():
        if data["count"] > 0:
            avg_stress = data["total_stress"] / data["count"]
            severity = "high" if avg_stress >= 7 else "medium" if avg_stress >= 4 else "low"
            trigger_list.append(StressTrigger(
                trigger=trigger,
                frequency=data["count"],
                severity=severity
            ))
    
    return sorted(trigger_list, key=lambda x: (-x.frequency, -x.severity == "high"))[:5]


def analyze_emotional_patterns(db: Session, user_id: int) -> List[EmotionalPattern]:
    cutoff = datetime.utcnow() - timedelta(days=30)
    mood_logs = db.query(MoodLog).filter(MoodLog.user_id == user_id, MoodLog.created_at >= cutoff).order_by(MoodLog.created_at).all()
    
    patterns = []
    for ml in mood_logs:
        patterns.append(EmotionalPattern(
            date=ml.created_at,
            dominant_mood=ml.mood,
            stress_trend=float(ml.stress_level)
        ))
    
    return patterns


# ------------------------------
# 💡 RECOMMENDATION GENERATION
# ------------------------------

def generate_recommendations(db: Session, user_id: int) -> List[Recommendation]:
    cutoff = datetime.utcnow() - timedelta(days=7)
    mood_logs = db.query(MoodLog).filter(MoodLog.user_id == user_id, MoodLog.created_at >= cutoff).all()
    daily_logs = db.query(DailyLog).filter(DailyLog.user_id == user_id, DailyLog.date >= cutoff).all()
    
    recommendations = []
    
    avg_stress = sum(ml.stress_level for ml in mood_logs) / len(mood_logs) if mood_logs else 5
    avg_sleep = sum(dl.sleep_hours for dl in daily_logs if dl.sleep_hours) / len([dl for dl in daily_logs if dl.sleep_hours]) if daily_logs else 7
    avg_study = sum(dl.study_hours for dl in daily_logs if dl.study_hours) / len([dl for dl in daily_logs if dl.study_hours]) if daily_logs else 6
    
    if avg_stress >= 7:
        recommendations.append(Recommendation(
            type="pomodoro",
            content="Use Pomodoro: 50 minutes study, 10 minutes break. This helps manage stress and maintain focus.",
            priority=1
        ))
        recommendations.append(Recommendation(
            type="environment",
            content="Change your study environment: try the terrace, a park, or near sunlight. Walking while revising can help too!",
            priority=2
        ))
    
    if avg_sleep < 6:
        recommendations.append(Recommendation(
            type="sleep",
            content="Aim for 7-8 hours of sleep. Set a fixed bedtime and put your phone away 1 hour before bed.",
            priority=1
        ))
    
    if avg_study > 10:
        recommendations.append(Recommendation(
            type="fun_time",
            content="Schedule guilt-free fun time with a strict ending time! You need breaks to avoid burnout.",
            priority=1
        ))
        recommendations.append(Recommendation(
            type="support_system",
            content="Talk to your parents, mentor, or friends. Sharing how you feel helps reduce stress.",
            priority=2
        ))
    
    recommendations.append(Recommendation(
        type="physical_exercise",
        content="Swap high-dopamine digital habits for physical exercise: a short walk, stretching, or any sport you like!",
        priority=2
    ))
    
    recommendations.append(Recommendation(
        type="healthy_snacks",
        content="When you crave street food, try healthy alternatives like fruits, nuts, or homemade snacks!",
        priority=3
    ))
    
    recommendations.append(Recommendation(
        type="audio_walk",
        content="Instead of social media bingeing, try an audio walk or listen to music/podcasts while walking!",
        priority=3
    ))
    
    recommendations.append(Recommendation(
        type="phone_away",
        content="Keep your phone away while studying. Use website blockers if needed to stay focused!",
        priority=3
    ))
    
    return sorted(recommendations, key=lambda x: x.priority)[:7]


def get_insights(db: Session, user_id: int) -> InsightResponse:
    stress_triggers = analyze_stress_triggers(db, user_id)
    emotional_patterns = analyze_emotional_patterns(db, user_id)
    recommendations = generate_recommendations(db, user_id)
    
    return InsightResponse(
        stress_triggers=stress_triggers,
        emotional_patterns=emotional_patterns,
        recommendations=recommendations
    )


# ------------------------------
# 🚨 SAFETY & CHAT FUNCTIONS
# ------------------------------

def check_safety_concern(message: str) -> bool:
    message_lower = message.lower()
    return any(keyword in message_lower for keyword in SAFETY_KEYWORDS)


def generate_chat_response(message: str, user_context: dict) -> dict:
    is_safety_concern = check_safety_concern(message)
    
    if is_safety_concern:
        return {
            "response": SAFETY_RESPONSE,
            "is_safety_concern": True,
            "safety_resources": SAFETY_RESOURCES,
            "disclaimer": MEDICAL_DISCLAIMER
        }
    
    message_lower = message.lower()
    
    response = ""
    if any(keyword in message_lower for keyword in ["tired", "exhausted", "drained"]):
        response = "It sounds like you're tired! Remember to take breaks using the Pomodoro technique and get enough sleep."
    elif any(keyword in message_lower for keyword in ["exam", "test", "nervous"]):
        response = "Exam anxiety is normal! Try deep breathing and break your study goals into small, manageable tasks."
    elif any(keyword in message_lower for keyword in ["not good enough", "stupid", "failure"]):
        response = "You are capable and doing your best! Don't compare yourself to others - focus on your own progress."
    else:
        motivational_responses = [
            "You're doing great! Remember to take regular breaks using the Pomodoro technique.",
            "Every step counts! Keep going, and don't forget to schedule some guilt-free fun time.",
            "I believe in you! Try changing your environment - a little sunlight can make a big difference.",
            "Stay focused, but remember to take care of yourself. Your mental health is just as important as your studies.",
            "You've got this! Reach out to your support system (parents, mentor, friends) when you need to."
        ]
        response = random.choice(motivational_responses)
    
    # Always add disclaimer to be safe
    response += MEDICAL_DISCLAIMER
    
    return {
        "response": response,
        "is_safety_concern": False,
        "safety_resources": None,
        "disclaimer": MEDICAL_DISCLAIMER
    }


# ------------------------------
# 📜 AI COMPANION SAFETY POLICY
# ------------------------------

AI_SAFETY_POLICY = """
# AI Companion Safety Policy

## What This App CAN Do:
- Help you track your mood and study habits
- Suggest healthy study-break routines (Pomodoro, etc.)
- Provide encouraging, supportive messages
- Connect you to professional help resources if needed

## What This App CANNOT Do:
- Provide medical or psychological diagnosis
- Prescribe medication or treatment
- Replace qualified mental health professionals
- Handle severe mental health crises alone

## If You're in Crisis:
Please contact one of these helplines immediately:
- AASRA: 9820466726 (24/7)
- iCall: 9152987821
- Vandrevala Foundation: 1860-2662-345
"""
