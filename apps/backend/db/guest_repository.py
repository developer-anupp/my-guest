from db.database import SessionLocal

from db.models import Guest


def find_by_phone(phone):

    session = SessionLocal()

    try:

        return session.query(Guest).filter(Guest.phone == phone).first()

    finally:

        session.close()


def create_guest(data):

    session = SessionLocal()

    try:

        guest = Guest(
            given_name=data.get("givenName"),
            surname=data.get("surname"),
            phone=data.get("phone"),
            email=data.get("email"),
            nationality=data.get("nationality"),
            date_of_birth=data.get("dateOfBirth"),
            gender=data.get("gender"),
        )

        session.add(guest)

        session.commit()

        session.refresh(guest)

        return guest

    finally:

        session.close()


def update_guest(guest_id, data):

    session = SessionLocal()

    try:

        guest = session.query(Guest).filter(Guest.guest_id == guest_id).first()

        guest.given_name = data.get("givenName")
        guest.surname = data.get("surname")
        guest.phone = data.get("phone")
        guest.email = data.get("email")
        guest.nationality = data.get("nationality")
        guest.date_of_birth = data.get("dateOfBirth")
        guest.gender = data.get("gender")

        session.commit()

        session.refresh(guest)

        return guest

    finally:

        session.close()
