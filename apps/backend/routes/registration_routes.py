from flask import Blueprint
from flask import jsonify
from flask import request

from decorators.db_decorator import with_db_session

from apps.backend.services.registration.registration_service import (
    RegistrationService,
)

registration_routes = Blueprint(
    "registration_routes",
    __name__,
)


@registration_routes.route(
    "/api/registration",
    methods=["POST"],
)
@with_db_session
def register_guest(db):

    payload = request.get_json()

    checkin = RegistrationService(db).register_guest(
        payload
    )

    return jsonify(
        {
            "guestId": str(checkin.guest_id),
            "checkinId": str(checkin.id),
            "registrationNumber": checkin.registration_number,
        }
    )