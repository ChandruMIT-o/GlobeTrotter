from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.schemas.auth import *
from app.services import auth_service, otp_service, email_service
from app.core.jwt import create_access_token
from app.schemas.auth import RegisterRequest
from app.core.config import ACCESS_TOKEN_EXPIRE_MINUTES

router = APIRouter(prefix="/auth", tags=["Auth"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    return auth_service.register_user(db, data)

@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = auth_service.authenticate(db, data.email, data.password)

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(
        {"sub": user.email},
        ACCESS_TOKEN_EXPIRE_MINUTES
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }


@router.post("/forgot-password")
def forgot_password(data: OTPRequest, db: Session = Depends(get_db)):
    otp = otp_service.create_otp(db, data.email)
    email_service.send_otp_email(data.email, otp)
    return {"message": "OTP sent"}

@router.post("/reset-password")
def reset_password(data: ResetPasswordRequest, db: Session = Depends(get_db)):
    if not otp_service.verify_otp(db, data.email, data.otp):
        raise HTTPException(status_code=400, detail="Invalid OTP")

    user = db.query(auth_service.User).filter_by(email=data.email).first()
    user.hashed_password = hash_password(data.new_password)
    db.commit()
    return {"message": "Password reset successful"}
