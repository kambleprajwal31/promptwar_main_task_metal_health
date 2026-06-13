from app.models.schemas import DashboardSummary, Recommendation
from typing import Dict, Any

# In-memory storage for demo
dashboard_data: Dict[str, Dict[str, Any]] = {}


def update_dashboard_data(user_id: str, mood: str, stress_level: int, sleep_hours: float, study_hours: float, triggers: list):
    if user_id not in dashboard_data:
        dashboard_data[user_id] = {
            "moods": [],
            "stress_levels": [],
            "sleep_hours": [],
            "study_hours": [],
            "triggers": []
        }

    data = dashboard_data[user_id]
    data["moods"].append(mood)
    data["stress_levels"].append(stress_level)
    data["sleep_hours"].append(sleep_hours)
    data["study_hours"].append(study_hours)
    data["triggers"].extend([t.type for t in triggers])

    # Keep last 10 entries
    if len(data["moods"]) > 10:
        data["moods"] = data["moods"][-10:]
        data["stress_levels"] = data["stress_levels"][-10:]
        data["sleep_hours"] = data["sleep_hours"][-10:]
        data["study_hours"] = data["study_hours"][-10:]


def get_dashboard_summary(user_id: str) -> DashboardSummary:
    data = dashboard_data.get(user_id, {})

    avg_stress = sum(data.get("stress_levels", [5])) / max(len(data.get("stress_levels", [])), 1)
    avg_sleep = sum(data.get("sleep_hours", [7])) / max(len(data.get("sleep_hours", [])), 1)
    avg_study = sum(data.get("study_hours", [5])) / max(len(data.get("study_hours", [])), 1)

    current_mood = data.get("moods", ["neutral"])[-1]

    # Most common triggers
    trigger_counts = {}
    for trigger in data.get("triggers", []):
        trigger_counts[trigger] = trigger_counts.get(trigger, 0) + 1
    common_triggers = sorted(trigger_counts.keys(), key=lambda k: trigger_counts[k], reverse=True)[:3]

    recent_recommendations = [
        Recommendation(
            type="pomodoro",
            title="Pomodoro Technique",
            content="50 minutes study, 10 minutes break",
            priority=1
        )
    ]

    return DashboardSummary(
        current_mood=current_mood,
        avg_stress_level=round(avg_stress, 1),
        avg_sleep_hours=round(avg_sleep, 1),
        avg_study_hours=round(avg_study, 1),
        common_triggers=common_triggers,
        recent_recommendations=recent_recommendations
    )
