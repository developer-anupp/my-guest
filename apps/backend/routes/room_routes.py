from flask import Blueprint, jsonify

from apps.backend.services.rooms.room_dashboard_service import RoomDashboardService
from apps.backend.services.rooms.room_service import RoomService

from decorators.db_decorator import with_db_session

frontoffice_room = Blueprint(
    "frontoffice_room",
    __name__,
    url_prefix="/api/frontoffice/rooms",
)


# ------------------------------------------------------
# Room Dashboard
# ------------------------------------------------------

@frontoffice_room.route("", methods=["GET"])
@with_db_session
def get_rooms(db):

    service = RoomDashboardService(db)

    rooms = service.get_rooms()

    return jsonify(rooms), 200


# ------------------------------------------------------
# Housekeeping completed
# ------------------------------------------------------

@frontoffice_room.route("/<uuid:room_id>/cleaned", methods=["POST"])
@with_db_session
def mark_room_available(room_id, db):

    service = RoomService(db)

    room = service.mark_room_available(room_id)

    return (
        jsonify(
            {
                "roomId": str(room.id),
                "message": "Room marked as available.",
            }
        ),
        200,
    )