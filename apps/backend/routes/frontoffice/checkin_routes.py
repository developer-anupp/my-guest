from flask import Blueprint, request, jsonify

from apps.backend.services.checkin.checkin_service import CheckInService
from apps.backend.services.checkin.checkin_query_service import CheckInQueryService

from decorators.db_decorator import with_db_session


checkin_routes = Blueprint(
    "frontoffice_checkin",
    __name__,
    url_prefix="/api/frontoffice/checkins",
)


# ------------------------------------------------------------------
# Create Check-In
# ------------------------------------------------------------------

@checkin_routes.route("", methods=["POST"])
@with_db_session
def create_checkin(db):

    payload = request.get_json()

    if not payload:
        return jsonify(
            {
                "message": "Request body is required",
            }
        ), 400

    service = CheckInService(db)

    checkin = service.save_checkin(payload)

    return (
        jsonify(
            {
                "checkInId": str(checkin.id),
                "registrationNumber": checkin.registration_number,
                "financialYear": checkin.financial_year,
                "status": checkin.status,
            }
        ),
        201,
    )


# ------------------------------------------------------------------
# Update Check-In
# ------------------------------------------------------------------

@checkin_routes.route("/<uuid:checkin_id>", methods=["PUT"])
@with_db_session
def update_checkin(checkin_id, db):

    payload = request.get_json()

    if not payload:
        return jsonify(
            {
                "message": "Update data required",
            }
        ), 400

    service = CheckInService(db)

    checkin = service.update_checkin_details(
        checkin_id,
        payload,
    )

    return (
        jsonify(
            {
                "checkInId": str(checkin.id),
                "registrationNumber": checkin.registration_number,
                "financialYear": checkin.financial_year,
                "status": checkin.status,
            }
        ),
        200,
    )

# ------------------------------------------------------------------
# Checkout Guest
# ------------------------------------------------------------------

@checkin_routes.route("/<uuid:checkin_id>/checkout", methods=["POST"])
@with_db_session
def checkout_checkin(checkin_id, db):

    service = CheckInService(db)

    checkin = service.checkout_checkin(checkin_id)

    return (
        jsonify(
            {
                "checkInId": str(checkin.id),
                "registrationNumber": checkin.registration_number,
                "status": checkin.status,
                "message": "Guest checked out successfully.",
            }
        ),
        200,
    )

# ------------------------------------------------------------------
# Get Active Check-In By Room
# ------------------------------------------------------------------

@checkin_routes.route("/by-room/<uuid:room_id>", methods=["GET"])
@with_db_session
def get_active_checkin_by_room(room_id, db):

    service = CheckInQueryService(db)

    checkin = service.get_active_checkin_by_room(room_id)

    if checkin is None:
        return jsonify(
            {
                "message": "No active check-in found.",
            }
        ), 404

    return jsonify(checkin), 200