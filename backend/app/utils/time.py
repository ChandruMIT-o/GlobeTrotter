from datetime import datetime, timedelta


def utc_now():
    """
    Returns current UTC datetime
    """
    return datetime.utcnow()


def minutes_from_now(minutes: int):
    """
    Returns UTC datetime after given minutes
    """
    return utc_now() + timedelta(minutes=minutes)
