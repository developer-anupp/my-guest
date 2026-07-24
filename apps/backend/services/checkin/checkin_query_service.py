from models.check_in import CheckIn
from models.guest_document import GuestIdentityDocument

from mappers.checkin_mapper import CheckInMapper
from constants.checkin_status import ACTIVE_CHECKIN_STATUSES

class CheckInQueryService:

    def __init__(self, db):
        self.db = db

    # ---------------------------------------------------------
    # Queries
    # ---------------------------------------------------------

    def get_active_checkin_by_room(self, room_id):

        checkin = (
            self.db.query(CheckIn)
            .filter(
                CheckIn.room_id == room_id,
                CheckIn.status.in_(ACTIVE_CHECKIN_STATUSES),
            )
            .first()
)

        if checkin is None:
            return None

        guest_identity_documents = (
            self.db.query(GuestIdentityDocument)
            .filter(
                GuestIdentityDocument.guest_id == checkin.guest_id,
            )
            .all()
        )

        return CheckInMapper.to_dict(
            checkin=checkin,
            guest_identity_documents=guest_identity_documents,
        )