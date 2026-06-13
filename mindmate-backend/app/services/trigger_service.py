from typing import List
from app.models.schemas import Trigger


def detect_triggers(journal_text: str, mood: str, stress_level: int, sleep_hours: float, distractions: str) -> List[Trigger]:
    triggers = []
    lower_journal = journal_text.lower()

    # Burnout
    burnout_keywords = ["tired", "exhausted", "burn out", "burnt out", "can't go on", "give up"]
    if any(k in lower_journal for k in burnout_keywords) or stress_level >= 8:
        triggers.append(
            Trigger(type="burnout", description="Feeling exhausted and overwhelmed with study load")
        )

    # Exam Anxiety
    anxiety_keywords = ["scared", "nervous", "worried", "anxious", "fail", "fear", "pressure"]
    if any(k in lower_journal for k in anxiety_keywords) or mood in ["anxious", "stressed"]:
        triggers.append(
            Trigger(type="exam_anxiety", description="Feeling anxious or scared about exam performance")
        )

    # Self-Doubt
    doubt_keywords = ["not good enough", "stupid", "dumb", "inferior", "compare", "others better"]
    if any(k in lower_journal for k in doubt_keywords):
        triggers.append(
            Trigger(type="self_doubt", description="Feeling not good enough or comparing yourself to others")
        )

    # Distraction
    distraction_keywords = ["phone", "social media", "instagram", "whatsapp", "youtube", "distracted"]
    if any(k in lower_journal for k in distraction_keywords) or distractions != "none":
        triggers.append(
            Trigger(type="distraction", description="Getting distracted by phone or social media")
        )

    # Sleep Issue
    if sleep_hours < 6:
        triggers.append(
            Trigger(type="sleep_issue", description="Not getting enough sleep (less than 6 hours)")
        )

    # Food Craving
    food_keywords = ["street food", "junk food", "craving", "oily", "fast food"]
    if any(k in lower_journal for k in food_keywords):
        triggers.append(
            Trigger(type="food_craving", description="Craving unhealthy junk or street food")
        )

    # Social Comparison
    comparison_keywords = ["others", "everyone else", "compare", "inferior", "better than me"]
    if any(k in lower_journal for k in comparison_keywords):
        triggers.append(
            Trigger(type="social_comparison", description="Comparing yourself with peers")
        )

    # Low Motivation
    motivation_keywords = ["no motivation", "don't feel like", "procrastinating", "lazy"]
    if any(k in lower_journal for k in motivation_keywords) or mood in ["sad"]:
        triggers.append(
            Trigger(type="low_motivation", description="Feeling low motivation to study")
        )

    # Lack of Support
    support_keywords = ["alone", "lonely", "no one to talk", "no support"]
    if any(k in lower_journal for k in support_keywords):
        triggers.append(
            Trigger(type="lack_of_support", description="Feeling lonely or without support")
        )

    return triggers
