from apps.backend.services.rooms.room_dashboard_service import RoomDashboardService
from apps.backend.services.rooms.work_queue_service import WorkQueueService


class SummaryService:

    def __init__(self, db):

        self.db = db

        self.room_service = RoomDashboardService(db)

        self.work_queue_service = WorkQueueService(db)

    from apps.backend.services.rooms.room_dashboard_service import RoomDashboardService
from apps.backend.services.rooms.work_queue_service import WorkQueueService

from constants.room_status import RoomStatus


class SummaryService:

    def __init__(self, db):
        self.db = db
        self.room_service = RoomDashboardService(db)
        self.work_queue_service = WorkQueueService(db)

    def get_summary(self):

        rooms = self.room_service.get_rooms()

        work_queue = self.work_queue_service.get_queue()

        occupied_rooms = sum(
            1 for room in rooms
            if room["status"] == RoomStatus.OCCUPIED
        )

        available_rooms = sum(
            1 for room in rooms
            if room["status"] == RoomStatus.AVAILABLE
        )

        pending_registrations = next(
            (
                widget["count"]
                for widget in work_queue["widgets"]
                if widget["id"] == "pendingRegistrations"
            ),
            0,
        )

        return {
            "occupiedRooms": occupied_rooms,
            "availableRooms": available_rooms,
            "pendingRegistrations": pending_registrations,
        }