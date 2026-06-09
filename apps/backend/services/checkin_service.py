import base64
import os
import uuid

from db.checkin_repository import create_checkin
from db.database import SessionLocal
from models.check_in import CheckIn
from constants.uploads import SIGNATURE_UPLOAD_DIR
from utils.file_storage import save_signature


def get_next_registration_number():
    session = SessionLocal()
    try:
        latest = (
            session.query(CheckIn).order_by(CheckIn.registration_number.desc()).first()
        )

        if not latest:
            return 1

        return latest.registration_number + 1

    finally:
        session.close()


def save_checkin(payload):
    registration_number = get_next_registration_number()

    checkin_data = {
        "guest_id": payload.get("guestId"),
        "registration_number": registration_number,
        "status": payload.get("status"),
        "arrival_date": payload.get("arrivalDate"),
        "departure_date": payload.get("departureDate"),
        "arriving_from": payload.get("arrivingFrom"),
        "proceeding_to": payload.get("proceedingTo"),
        "purpose": payload.get("purpose"),
        "booked_by": payload.get("bookedBy"),
        "payment_details": payload.get("paymentDetails"),
        "room_no": payload.get("roomNo"),
        "pax": payload.get("pax"),
        "tariff": payload.get("tariff"),
        "plan": payload.get("plan"),
        "advance_amount": payload.get("advanceAmount"),
        "receipt_no": payload.get("receiptNo"),
        "bill_no": payload.get("billNo"),
        # file handling
        "signature_path": save_signature(payload.get("signature")),
    }

    return create_checkin(checkin_data)
