from app.models.schemas import ChatResponse
from app.services.safety_service import check_safety_concern, get_safety_response


def generate_chat_response(user_id: str, message: str) -> ChatResponse:
    if check_safety_concern(message):
        safety_msg, resources = get_safety_response()
        return ChatResponse(
            message=safety_msg,
            is_safety_concern=True,
            safety_resources=resources
        )

    lower_msg = message.lower()

    if "tired" in lower_msg or "exhausted" in lower_msg:
        return ChatResponse(
            message="I understand you're feeling tired. Preparing for exams can be draining. Try a 10-minute walk and then take a short break away from your phone.",
            is_safety_concern=False
        )
    elif "anxious" in lower_msg or "nervous" in lower_msg or "worried" in lower_msg:
        return ChatResponse(
            message="It's okay to feel anxious. Exam pressure is real. Try taking deep breaths for 2 minutes and then write down one small task to focus on.",
            is_safety_concern=False
        )
    elif "fail" in lower_msg or "scared" in lower_msg:
        return ChatResponse(
            message="I hear you. It's natural to feel scared. Remember, your worth isn't measured by one exam. Try talking to someone you trust about how you're feeling.",
            is_safety_concern=False
        )
    elif "distracted" in lower_msg or "phone" in lower_msg or "social media" in lower_msg:
        return ChatResponse(
            message="Distraction is normal. Try keeping your phone in another room for 50 minutes, then take a 10-minute phone-free break.",
            is_safety_concern=False
        )
    else:
        return ChatResponse(
            message="Thanks for sharing. I'm here to support you. How are you feeling about your preparation today?",
            is_safety_concern=False
        )
