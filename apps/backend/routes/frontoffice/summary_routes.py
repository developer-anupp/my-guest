from flask import Blueprint, jsonify

from apps.backend.services.rooms.summary_service import SummaryService
from decorators.db_decorator import with_db_session


frontoffice_summary = Blueprint(
    "frontoffice_summary",
    __name__,
    url_prefix="/api/frontoffice/summary",
)


@frontoffice_summary.route("", methods=["GET"])
@with_db_session
def get_summary(db):

    service = SummaryService(db)

    summary = service.get_summary()

    return jsonify(summary), 200