from app.db.session import engine
from app.db.base import Base

# Import models so SQLAlchemy knows them
from app.models.user import User
from app.models.otp import OTP


def init_db():
    """
    Initializes the database and creates all tables.
    """
    Base.metadata.create_all(bind=engine)
    print("✅ Database initialized successfully")
