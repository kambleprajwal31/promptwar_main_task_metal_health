"""
Simple in-memory rate limiter for MVP.
For production, use Redis-based solution.
"""
from fastapi import Request, HTTPException
from collections import defaultdict
import time
from typing import Dict, Tuple

# Rate limit: 100 requests per minute per user
RATE_LIMIT = 100
RATE_LIMIT_WINDOW = 60  # seconds

# In-memory storage (will reset on server restart)
request_counts: Dict[str, Tuple[int, float]] = defaultdict(lambda: (0, time.time()))


def rate_limiter(request: Request) -> None:
    """Simple rate limiting dependency"""
    client_ip = request.client.host
    current_time = time.time()
    
    count, window_start = request_counts[client_ip]
    
    # Reset window if expired
    if current_time - window_start > RATE_LIMIT_WINDOW:
        request_counts[client_ip] = (1, current_time)
        return
    
    # Check limit
    if count >= RATE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Please try again later."
        )
    
    # Increment count
    request_counts[client_ip] = (count + 1, window_start)
