from flask import Blueprint, request, jsonify

from services.checkin_service import save_checkin

checkin_routes = Blueprint("checkin", __name__)


@checkin_routes.route("/api/checkins", methods=["POST"])
def create_checkin():

    payload = request.get_json()

    checkin = save_checkin(payload)

    return jsonify(
        {
            "checkInId": str(checkin.check_in_id),
            "registrationNumber": checkin.registration_number,
            "status": checkin.status,
        }
    )
