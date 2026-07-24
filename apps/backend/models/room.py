from sqlalchemy import Column, String, Integer, Boolean

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.orm import relationship

from db.database import Base

import uuid


class Room(Base):

    __tablename__ = "rooms"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    room_no = Column(String(20), nullable=False, unique=True)

    room_type = Column(String(50), nullable=True)

    floor = Column(String(20), nullable=True)

    max_occupancy = Column(Integer, nullable=True)

    is_active = Column(Boolean, nullable=False, default=True)

    check_ins = relationship(
        "CheckIn",
        back_populates="room",
    )
    needs_cleaning = Column(
        Boolean,
        nullable=False,
        default=False,
    )
    