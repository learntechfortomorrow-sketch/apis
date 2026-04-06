from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database import get_db
from app.models import User

security = HTTPBearer()

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
) -> User:
    api_key = credentials.credentials
    user = db.query(User).filter(User.api_key == api_key).first()
    
    if not user:
        raise HTTPException(status_code=401, detail="Invalid API key")
    
    # Check quota reset
    from datetime import datetime
    now = datetime.utcnow()
    if now.month != user.quota_reset_at.month:
        user.used_quota = 0
        user.quota_reset_at = now
        db.commit()
    
    return user

def check_quota(user: User = Depends(get_current_user)) -> User:
    if user.used_quota >= user.monthly_quota:
        raise HTTPException(
            status_code=429, 
            detail=f"Quota exceeded. Limit: {user.monthly_quota}. Upgrade your plan."
        )
    return user