from sqlalchemy import Column, Integer, String, Text
from app.db.base import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)

    phone = Column(String)
    country = Column(String)
    state = Column(String)
    city = Column(String)

    description = Column(Text)
    profile_pic = Column(String)

    hashed_password = Column(String, nullable=False)
