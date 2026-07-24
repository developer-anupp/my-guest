from db.database import SessionLocal

from models.check_in import CheckIn

from utils.financial_year import get_financial_year


def get_next_registration_number():

    session = SessionLocal()

    try:

        fy = get_financial_year()

        latest = (
            session.query(CheckIn)
            .filter(CheckIn.financial_year == fy)
            .order_by(CheckIn.registration_number.desc())
            .first()
        )

        if latest:

            return str(int(latest.registration_number) + 1)

        return "1"

    finally:

        session.close()
