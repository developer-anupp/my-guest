from utils.date import parse_date
from models.guest import Guest


def find_by_mobile(db, mobile):

    return (
        db.query(Guest)
        .filter(Guest.mobile == mobile)
        .first()
    )


def create_guest(db, data):

    guest = Guest(
        name=data.get("name"),
        mobile=data.get("mobile"),
        email=data.get("email"),
        date_of_birth=parse_date(data.get("dateOfBirth")),
        gender=data.get("gender"),
        nationality=data.get("nationality"),
        address=data.get("address"),
        is_foreign_national=data.get(
            "isForeignNational",
            False,
        ),
    )

    db.add(guest)

    db.flush()

    db.refresh(guest)

    return guest


def update_guest(
    db,
    guest_id,
    data,
):

    guest = (
        db.query(Guest)
        .filter(Guest.id == guest_id)
        .first()
    )

    if guest is None:
        raise Exception("Guest not found")

    guest.name = data.get("name")

    guest.mobile = data.get("mobile")

    guest.email = data.get("email")

    guest.date_of_birth = parse_date(
        data.get("dateOfBirth")
    )

    guest.gender = data.get("gender")

    guest.nationality = data.get("nationality")

    guest.address = data.get("address")

    guest.is_foreign_national = data.get(
        "isForeignNational",
        False,
    )

    db.flush()

    db.refresh(guest)

    return guest