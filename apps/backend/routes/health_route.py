from flask import Blueprint, jsonify
from apps.backend.services.common.health_service import get_system_health

bp = Blueprint("health", __name__, url_prefix="/api")


@bp.route("/api/health", methods=["GET"])
def health():
    return jsonify(get_system_health())
