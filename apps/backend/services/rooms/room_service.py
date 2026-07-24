from db.room_repository import (
    mark_room_available,
    mark_room_for_cleaning,
)


class RoomService:

    def __init__(self, db):
        self.db = db

    def mark_room_dirty(self, room_id):

        return mark_room_for_cleaning(room_id)

    def mark_room_available(self, room_id):

        return mark_room_available(room_id)