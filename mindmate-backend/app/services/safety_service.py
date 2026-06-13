from typing import Tuple, List


SAFETY_KEYWORDS = [
    "kill myself", "suicide", "want to die", "can't go on", "end it all",
    "no reason to live", "life isn't worth", "self-harm", "harm myself"
]

SAFETY_RESOURCES = [
    "AASRA Helpline: 9820466726",
    "iCall Helpline: 9152987821",
    "Vandrevala Foundation: 1860-2662-345"
]


def check_safety_concern(message: str) -> bool:
    lower_message = message.lower()
    for keyword in SAFETY_KEYWORDS:
        if keyword in lower_message:
            return True
    return False


def get_safety_response() -> Tuple[str, List[str]]:
    return (
        "This sounds heavy. I'm really concerned about you. Please reach out to a trusted person right away.",
        SAFETY_RESOURCES
    )
