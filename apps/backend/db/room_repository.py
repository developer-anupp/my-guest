from db.database import SessionLocal

from models.room import Room


def mark_room_for_cleaning(room_id):

    session = SessionLocal()

    try:

        room = (
            session.query(Room)
            .filter(Room.id == room_id)
            .first()
        )

        if room is None:

            raise Exception("Room not found")

        room.needs_cleaning = True

        session.commit()

        session.refresh(room)

        return room

    finally:

        session.close()


def mark_room_available(room_id):

    session = SessionLocal()

    try:

        room = (
            session.query(Room)
            .filter(Room.id == room_id)
            .first()
        )

        if room is None:

            raise Exception("Room not found")

        room.needs_cleaning = False

        session.commit()

        session.refresh(room)

        return room

    finally:

        session.close()