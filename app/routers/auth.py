from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database import get_db
from app.models import User
from app.utils.security import generate_api_key
from app.dependencies import get_current_user
from pydantic import BaseModel, EmailStr

router = APIRouter(prefix="/auth", tags=["Authentication"])

class RegisterRequest(BaseModel):
    email: EmailStr

@router.post("/register")
async def register(data: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        raise HTTPException(400, "Email already registered")
    
    user = User(
        email=data.email,
        api_key=generate_api_key(),
        monthly_quota=50  # Free tier
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    
    return {
        "api_key": user.api_key,
        "tier": "free",
        "quota": 50,
        "message": "Save this API key - it won't be shown again"
    }

@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {
        "email": current_user.email,
        "tier": current_user.tier,
        "used": current_user.used_quota,
        "limit": current_user.monthly_quota,
        "remaining": current_user.monthly_quota - current_user.used_quota
    }