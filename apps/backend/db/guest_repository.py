from utils.date import parse_date
from db.database import SessionLocal
from models.guest import Guest
from utils.file_storage import save_signature


def find_by_mobile(mobile):

    session = SessionLocal()

    try:

        return session.query(Guest).filter(Guest.mobile == mobile).first()

    finally:

        session.close()


def create_guest(data):

    session = SessionLocal()

    try:

        guest = Guest(
            name=data.get("name"),
            mobile=data.get("mobile"),
            email=data.get("email"),
            date_of_birth=parse_date(data.get("dateOfBirth")),
            gender=data.get("gender"),
            nationality=data.get("nationality"),
            address=data.get("address"),
            document_type=data.get("documentType"),
            document_number=data.get("documentNumber"),
            document_path=data.get("capturedDocument"),
            is_foreign_national=data.get(
                "isForeignNational",
                False,
            ),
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

        guest = session.query(Guest).filter(Guest.id == guest_id).first()

        if not guest:
            return None

        guest.name = data.get("name")

        guest.mobile = data.get("mobile")

        guest.email = data.get("email")

        guest.date_of_birth = parse_date(data.get("dateOfBirth"))

        guest.gender = data.get("gender")

        guest.nationality = data.get("nationality")

        guest.address = data.get("address")

        guest.document_type = data.get("documentType")

        guest.document_number = data.get("documentNumber")

        guest.document_path = save_signature(data.get("capturedDocument"))

        guest.is_foreign_national = data.get(
            "isForeignNational",
            False,
        )

        session.commit()

        session.refresh(guest)

        return guest

    finally:

        session.close()
