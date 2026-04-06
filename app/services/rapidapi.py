"""
RapidAPI integration middleware
Handles proxy headers and user tracking
"""
from fastapi import Request
import logging

logger = logging.getLogger(__name__)

class RapidAPIMiddleware:
    async def __call__(self, request: Request, call_next):
        # RapidAPI sends these headers to identify users
        rapidapi_user = request.headers.get("x-rapidapi-user")
        rapidapi_proxy = request.headers.get("x-rapidapi-proxy-secret")
        
        if rapidapi_user:
            # Log for analytics (optional)
            logger.info(f"RapidAPI request from user: {rapidapi_user}")
            # Store in request state for later use
            request.state.rapidapi_user = rapidapi_user
        
        response = await call_next(request)
        
        # Add headers that help RapidAPI track usage
        response.headers["X-RateLimit-Limit"] = str(getattr(request.state, 'quota_limit', 100))
        response.headers["X-RateLimit-Remaining"] = str(getattr(request.state, 'quota_remaining', 99))
        
        return response