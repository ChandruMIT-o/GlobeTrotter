from sqlalchemy import Column, Integer, String, DateTime
from app.db.base import Base
from app.utils.time import minutes_from_now

class OTP(Base):
    __tablename__ = "otps"

    id = Column(Integer, primary_key=True)
    email = Column(String, index=True)
    code = Column(String)
    expires_at = Column(DateTime, default=lambda: minutes_from_now(10))
