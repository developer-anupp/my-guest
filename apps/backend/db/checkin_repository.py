from db.database import SessionLocal
from models.check_in import CheckIn


def create_checkin(data):

    session = SessionLocal()

    try:

        checkin = CheckIn(**data)

        session.add(checkin)

        session.commit()

        session.refresh(checkin)

        return checkin

    finally:

        session.close()
