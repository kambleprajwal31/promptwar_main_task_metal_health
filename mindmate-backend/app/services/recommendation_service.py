from typing import List
from app.models.schemas import Recommendation, Trigger


def generate_recommendations(triggers: List[Trigger]) -> List[Recommendation]:
    recommendations = []

    for trigger in triggers:
        if trigger.type == "burnout":
            recommendations.extend([
                Recommendation(
                    type="pomodoro",
                    title="Pomodoro Technique",
                    content="Study for 50 minutes, then take a 10-minute phone-free break. Stretch or drink water during breaks.",
                    priority=1
                ),
                Recommendation(
                    type="guilt_free_fun",
                    title="Guilt-Free Fun Time",
                    content="Set aside 1 hour every evening for light comedy, hobby, or talking to a friend with strict ending time.",
                    priority=1
                ),
                Recommendation(
                    type="environment_change",
                    title="Change Your Environment",
                    content="Go to the terrace, park, or open space. Get sunlight for at least 15 minutes.",
                    priority=2
                )
            ])

        elif trigger.type == "exam_anxiety" or trigger.type == "self_doubt":
            recommendations.extend([
                Recommendation(
                    type="support_system",
                    title="Talk to Someone You Trust",
                    content="Share your feelings with a parent, mentor, teacher, or supportive friend.",
                    priority=1
                ),
                Recommendation(
                    type="small_task",
                    title="One Small Achievable Task",
                    content="Write down one tiny task you can complete right now and do it first.",
                    priority=2
                ),
                Recommendation(
                    type="motivation",
                    title="Remember Your Worth",
                    content="Your life is worth far more than any exam. You are capable and doing your best.",
                    priority=1
                )
            ])

        elif trigger.type == "distraction":
            recommendations.extend([
                Recommendation(
                    type="phone_away",
                    title="Keep Phone Away",
                    content="Keep your phone in another room while studying.",
                    priority=1
                ),
                Recommendation(
                    type="website_blockers",
                    title="Use Website Blockers",
                    content="Install website blockers to block social media during study hours.",
                    priority=2
                ),
                Recommendation(
                    type="audio_walk",
                    title="Audio Walk Instead",
                    content="Instead of scrolling, go for an audio walk, listen to music, or a podcast.",
                    priority=2
                )
            ])

        elif trigger.type == "sleep_issue":
            recommendations.extend([
                Recommendation(
                    type="fixed_sleep",
                    title="Fixed Sleep Schedule",
                    content="Sleep and wake up at fixed times every day.",
                    priority=1
                ),
                Recommendation(
                    type="wind_down",
                    title="Create a Wind-Down Routine",
                    content="Avoid devices 1 hour before bed, try reading or light stretching.",
                    priority=2
                )
            ])

        elif trigger.type == "food_craving":
            recommendations.extend([
                Recommendation(
                    type="healthy_snacks",
                    title="Healthy Snack Alternatives",
                    content="Try nuts, fruits, smoothies, or dark chocolate instead of oily street food.",
                    priority=1
                )
            ])

        elif trigger.type == "lack_of_support":
            recommendations.extend([
                Recommendation(
                    type="reach_out",
                    title="Reach Out",
                    content="Talk to your parents, mentor, teacher, or a trusted friend.",
                    priority=1
                )
            ])

        elif trigger.type == "low_motivation":
            recommendations.extend([
                Recommendation(
                    type="small_steps",
                title="Start Small",
                content="Just start with 10 minutes of study.",
                priority=1
                )
            ])

    # Default recommendations
    if len(recommendations) < 2:
        recommendations.append(
            Recommendation(
                type="walk",
                title="Take a Short Walk",
                content="Go for a 10-minute walk to refresh your mind.",
                priority=2
            )
        )
    return recommendations
