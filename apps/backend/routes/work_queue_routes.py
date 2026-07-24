from flask import Blueprint, jsonify

from apps.backend.services.rooms.work_queue_service import WorkQueueService
from decorators.db_decorator import with_db_session

work_queue = Blueprint(
    "work_queue",
    __name__,
    url_prefix="/api/frontoffice/workqueue",
)


@work_queue.route("", methods=["GET"])
@with_db_session
def get_work_queue(db):

    service = WorkQueueService(db)

    return jsonify(service.get_queue()), 200