from datetime import datetime, timedelta, timezone
from decimal import Decimal
from models.room import Room
from models.guest import Guest
from models.guest_document import GuestIdentityDocument
from models.check_in import CheckIn
from db.database import SessionLocal
from constants.checkin_status import CheckInStatus

session = SessionLocal()


# ----------------------------------------------------------------------
# Helpers
# ----------------------------------------------------------------------


def get_room(room_no):

    room = (
        session.query(Room)
        .filter(Room.room_no == room_no)
        .first()
    )

    return room


def get_guest(mobile):

    guest = (
        session.query(Guest)
        .filter(Guest.mobile == mobile)
        .first()
    )

    return guest


def checkin_exists(registration_number, financial_year):

    return (
        session.query(CheckIn)
        .filter(
            CheckIn.registration_number == registration_number,
            CheckIn.financial_year == financial_year,
        )
        .first()
        is not None
    )


# ----------------------------------------------------------------------
# Seed Rooms
# ----------------------------------------------------------------------


def seed_rooms():

    print("Seeding Rooms...")

    rooms = [

        ("101", "Deluxe", "1"),
        ("102", "Deluxe", "1"),
        ("103", "Deluxe", "1"),
        ("104", "Suite", "1"),
        ("105", "Suite", "1"),

        ("201", "Standard", "2"),
        ("202", "Standard", "2"),
        ("203", "Standard", "2"),
        ("204", "Standard", "2"),
        ("205", "Standard", "2"),

    ]

    for room_no, room_type, floor in rooms:

        room = get_room(room_no)

        if room:
            continue

        room = Room(
            room_no=room_no,
            room_type=room_type,
            floor=floor,
            max_occupancy=2,
            is_active=True,
        )

        session.add(room)

    session.commit()

    print("Rooms seeded.")


# ----------------------------------------------------------------------
# Seed Guests
# ----------------------------------------------------------------------


def seed_guests():

    print("Seeding Guests...")

    guests = [

        {
            "name": "John Mathew",
            "mobile": "9000000001",
            "email": "john@example.com",
            "gender": "Male",
            "nationality": "Indian",
            "address": "Kochi",
        },

        {
            "name": "Maria Joseph",
            "mobile": "9000000002",
            "email": "maria@example.com",
            "gender": "Female",
            "nationality": "Indian",
            "address": "Thrissur",
        },

        {
            "name": "Rahul Nair",
            "mobile": "9000000003",
            "email": "rahul@example.com",
            "gender": "Male",
            "nationality": "Indian",
            "address": "Trivandrum",
        },

        {
            "name": "David Thomas",
            "mobile": "9000000004",
            "email": "david@example.com",
            "gender": "Male",
            "nationality": "Indian",
            "address": "Kottayam",
        },

        {
            "name": "Anil Kumar",
            "mobile": "9000000005",
            "email": "anil@example.com",
            "gender": "Male",
            "nationality": "Indian",
            "address": "Kannur",
        },

    ]

    for guest_data in guests:

        guest = get_guest(guest_data["mobile"])

        if guest:
            continue

        guest = Guest(

            name=guest_data["name"],

            mobile=guest_data["mobile"],

            email=guest_data["email"],

            gender=guest_data["gender"],

            nationality=guest_data["nationality"],

            address=guest_data["address"],

            is_foreign_national=False,

        )

        session.add(guest)

    session.commit()

    print("Guests seeded.")

    # ----------------------------------------------------------------------
# Seed Identity Documents
# ----------------------------------------------------------------------


def add_document(
    guest,
    document_type,
    page_name,
    document_path,
    display_order,
):

    exists = (
        session.query(GuestIdentityDocument)
        .filter(
            GuestIdentityDocument.guest_id == guest.id,
            GuestIdentityDocument.document_path == document_path,
        )
        .first()
    )

    if exists:
        return

    document = GuestIdentityDocument(

        guest_id=guest.id,

        document_type=document_type,

        document_path=document_path,

        page_name=page_name,


    )

    session.add(document)


def seed_identity_documents():

    print("Seeding Identity Documents...")

    john = get_guest("9000000001")

    maria = get_guest("9000000002")

    rahul = get_guest("9000000003")

    david = get_guest("9000000004")

    anil = get_guest("9000000005")

    # --------------------------------------------------------------
    # John
    # --------------------------------------------------------------

    add_document(

        john,

        "Passport",

        "Passport Page 1",

        "uploads/demo/passport_page1.jpg",

        1,

    )

    add_document(

        john,

        "Passport",

        "Passport Page 2",

        "uploads/demo/passport_page2.jpg",

        2,

    )

    # --------------------------------------------------------------
    # Maria
    # --------------------------------------------------------------

    add_document(

        maria,

        "Passport",

        "Passport Page 1",

        "uploads/demo/passport_page1.jpg",

        1,

    )

    add_document(

        maria,

        "Passport",

        "Passport Page 2",

        "uploads/demo/passport_page2.jpg",

        2,

    )

    # --------------------------------------------------------------
    # Rahul
    # --------------------------------------------------------------

    add_document(

        rahul,

        "Driving Licence",

        "Driving Licence",

        "uploads/demo/driving_licence.jpg",

        1,

    )

    # --------------------------------------------------------------
    # David
    # --------------------------------------------------------------

    add_document(

        david,

        "Aadhaar",

        "Aadhaar Front",

        "uploads/demo/aadhaar_front.jpg",

        1,

    )

    add_document(

        david,

        "Aadhaar",

        "Aadhaar Back",

        "uploads/demo/aadhaar_back.jpg",

        2,

    )

    # --------------------------------------------------------------
    # Anil
    # --------------------------------------------------------------

    add_document(

        anil,

        "Passport",

        "Passport Page 1",

        "uploads/demo/passport_page1.jpg",

        1,

    )

    session.commit()

    print("Identity Documents seeded.")

    # ----------------------------------------------------------------------
# Financial Year
# ----------------------------------------------------------------------


def get_financial_year():

    today = datetime.today()

    if today.month >= 4:

        return f"{today.year}-{str(today.year + 1)[2:]}"

    return f"{today.year - 1}-{str(today.year)[2:]}"


# ----------------------------------------------------------------------
# Seed CheckIns
# ----------------------------------------------------------------------


def create_checkin(

    registration_number,

    guest,

    room,

    status,

    arrival_offset,

    departure_offset,

    purpose,

):

    financial_year = get_financial_year()

    if checkin_exists(
        registration_number,
        financial_year,
    ):
        return

    today = datetime.today()
    now = datetime.now(timezone.utc)

    checkin = CheckIn(

        registration_number=registration_number,

        financial_year=financial_year,

        guest_id=guest.id,

        room_id=room.id if room else None,

        status=status,

        checked_in_on=now + timedelta(days=arrival_offset),

        checked_out_on=(
            today + timedelta(days=departure_offset)
            if status == CheckInStatus.CHECKED_OUT
            else None
        ),

        expected_check_out_date=today + timedelta(days=departure_offset),

        arriving_from="Kochi",

        proceeding_to="Bangalore",

        purpose=purpose,

        booked_by="Direct",

        payment_details="Cash",

        pax=2,

        tariff=Decimal("2500.00"),

        plan="EP",

        advance_amount=Decimal("1000.00"),

        receipt_no=None,
        bill_no=None,

        signature_path="uploads/demo/signature.png",

    )

    session.add(checkin)


def seed_checkins():

    print("Seeding CheckIns...")

    john = get_guest("9000000001")

    maria = get_guest("9000000002")

    rahul = get_guest("9000000003")

    david = get_guest("9000000004")

    anil = get_guest("9000000005")

    room101 = get_room("101")

    room102 = get_room("102")

    room104 = get_room("104")

    room201 = get_room("201")

    room202 = get_room("202")

    # --------------------------------------------------------------
    # Active CheckIns
    # --------------------------------------------------------------

    create_checkin(

        "000001",

        john,

        room101,

        CheckInStatus.CHECKED_IN,

        -1,

        2,

        "Business",

    )

    create_checkin(

        "000002",

        maria,

        room102,

        CheckInStatus.CHECKED_IN,

        0,

        3,

        "Family Visit",

    )

    create_checkin(

        "000003",

        rahul,

        room104,

        CheckInStatus.CHECKED_IN,

        -2,

        1,

        "Tourism",

    )

    # --------------------------------------------------------------
    # Pending Registration
    # --------------------------------------------------------------

    create_checkin(

        "000004",

        david,

        room201,

        CheckInStatus.REG_FORM_FILLED,

        0,

        2,

        "Business",

    )

    # --------------------------------------------------------------
    # Checked Out
    # --------------------------------------------------------------

    create_checkin(

        "000005",

        anil,

        room202,

        CheckInStatus.CHECKED_OUT,

        -5,

        -1,

        "Conference",

    )

    room202.needs_cleaning = True
    session.commit()

    print("CheckIns seeded.")

    # ----------------------------------------------------------------------
# Main
# ----------------------------------------------------------------------


def main():

    try:

        print("------------------------------------------")
        print("Phoenix Demo Data Seeder")
        print("------------------------------------------")

        seed_rooms()

        seed_guests()

        seed_identity_documents()

        seed_checkins()

        print("------------------------------------------")
        print("Demo data seeded successfully.")
        print("------------------------------------------")

    except Exception as exception:

        session.rollback()

        print("------------------------------------------")
        print("Demo data seeding failed.")
        print("------------------------------------------")
        print(exception)

        raise

    finally:

        session.close()


# ----------------------------------------------------------------------
# Entry Point
# ----------------------------------------------------------------------

if __name__ == "__main__":

    main()