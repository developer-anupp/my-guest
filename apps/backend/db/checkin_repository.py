from datetime import datetime, timezone

from models.check_in import CheckIn

from constants.checkin_status import CheckInStatus


def checkout_guest(db, checkin_id):

    checkin = (
        db.query(CheckIn)
        .filter(CheckIn.id == checkin_id)
        .first()
    )

    if checkin is None:
        raise Exception("Check-in not found")

    checkin.status = CheckInStatus.CHECKED_OUT

    checkin.checked_out_on = datetime.now(timezone.utc)

    db.flush()

    db.refresh(checkin)

    return checkin


def create_checkin(db, data):

    checkin = CheckIn(**data)

    db.add(checkin)

    db.flush()

    db.refresh(checkin)

    return checkin


def update_checkin(db, checkin_id, data):

    checkin = (
        db.query(CheckIn)
        .filter(CheckIn.id == checkin_id)
        .first()
    )

    if checkin is None:
        raise Exception("Check-in not found")

    for field, value in data.items():

        if value is not None:
            setattr(checkin, field, value)

    db.flush()

    db.refresh(checkin)

    return checkin