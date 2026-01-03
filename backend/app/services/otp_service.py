import random
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.otp import OTP

def generate_otp():
    return str(random.randint(100000, 999999))

def create_otp(db: Session, email: str):
    otp_code = generate_otp()
    otp = OTP(email=email, code=otp_code)
    db.add(otp)
    db.commit()
    return otp_code

def verify_otp(db: Session, email: str, code: str) -> bool:
    otp = db.query(OTP).filter(
        OTP.email == email,
        OTP.code == code,
        OTP.expires_at > datetime.utcnow()
    ).first()

    if otp:
        db.delete(otp)
        db.commit()
        return True
    return False
