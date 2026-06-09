from flask import Blueprint

from flask import request

from flask import jsonify

from services.guest_service import save_guest

guest_routes = Blueprint("guest_routes", __name__)


@guest_routes.route("/api/guests", methods=["POST"])
def register_guest():

    payload = request.get_json()
    print("Payload received in route:", payload)
    result = save_guest(payload)

    return jsonify(result)
