from sqlalchemy.orm import Session
from app.models.user import User
from app.core.security import hash_password, verify_password


def register_user(db: Session, data: dict):
    user = User(
        first_name=data["first_name"],
        last_name=data["last_name"],
        email=data["email"],
        phone=data.get("phone"),
        country=data.get("country"),
        state=data.get("state"),
        city=data.get("city"),
        description=data.get("description"),
        profile_pic=data.get("profile_pic"),
        hashed_password=hash_password(data["password"]),
    )

    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate(db: Session, email: str, password: str):
    """
    Authenticate user for login
    """
    user = db.query(User).filter(User.email == email).first()

    if not user:
        return None

    if not verify_password(password, user.hashed_password):
        return None

    return user
