from sqlalchemy import and_

from models.room import Room
from models.check_in import CheckIn
from models.guest import Guest

from constants.checkin_status import CheckInStatus
from constants.room_status import (
    RoomStatus,
    ROOM_STATUS_LABELS,
    ROOM_STATUS_UI,
)


class RoomDashboardService:

    def __init__(self, db):
        self.db = db

    def get_rooms(self):

        results = (
            self.db.query(
                Room,
                CheckIn,
                Guest,
            )
            .outerjoin(
                CheckIn,
                and_(
                    CheckIn.room_id == Room.id,
                    CheckIn.status == CheckInStatus.CHECKED_IN,
                ),
            )
            .outerjoin(
                Guest,
                Guest.id == CheckIn.guest_id,
            )
            .filter(Room.is_active.is_(True))
            .order_by(Room.room_no)
            .all()
        )

        rooms = []

        for room, checkin, guest in results:

            if checkin:
                status = RoomStatus.OCCUPIED
            elif room.needs_cleaning:
                status = RoomStatus.DIRTY
            else:
                status = RoomStatus.AVAILABLE

            rooms.append(
                {
                    "id": str(room.id),
                    "roomNo": room.room_no,
                    "roomType": room.room_type,
                    "floor": room.floor,
                    "maxOccupancy": room.max_occupancy,

                    "status": status,
                    "statusLabel": ROOM_STATUS_LABELS[status],
                    "statusUI": ROOM_STATUS_UI[status],

                    "guest": (
                        {
                            "id": str(guest.id),
                            "name": guest.name,
                            "mobile": guest.mobile,
                            "email": guest.email,
                            "nationality": guest.nationality,
                            "gender": guest.gender,
                            "isForeignNational": guest.is_foreign_national,
                        }
                        if guest
                        else None
                    ),

                    "checkIn": (
                        {
                            "id": str(checkin.id),
                            "registrationNumber": checkin.registration_number,
                            "checkedInDate": checkin.checked_in_on,
                            "checkedOutDate": checkin.checked_out_on,
                            "expectedCheckOutDate": checkin.expected_check_out_date,
                            "arrivingFrom": checkin.arriving_from,
                            "proceedingTo": checkin.proceeding_to,
                            "purpose": checkin.purpose,
                            "plan": checkin.plan,
                            "tariff": (
                                float(checkin.tariff)
                                if checkin.tariff
                                else None
                            ),
                            "advanceAmount": (
                                float(checkin.advance_amount)
                                if checkin.advance_amount
                                else None
                            ),
                            "paymentDetails": checkin.payment_details,
                            "pax": checkin.pax,
                            "signaturePath": checkin.signature_path,
                        }
                        if checkin
                        else None
                    ),
                }
            )

        return rooms