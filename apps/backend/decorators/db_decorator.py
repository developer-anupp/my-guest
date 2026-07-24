from functools import wraps

from db.database import SessionLocal


def with_db_session(func):

    @wraps(func)
    def wrapper(*args, **kwargs):

        db = SessionLocal()

        try:
            result = func(*args, db=db, **kwargs)
            db.commit()
            return result

        except Exception:
            db.rollback()
            raise

        finally:
            db.close()

    return wrapper