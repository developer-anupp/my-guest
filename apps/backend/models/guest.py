from sqlalchemy import (
    Column,
    String,
    Boolean,
    Text,
    Date,
)

from sqlalchemy.dialects.postgresql import UUID

from db.database import Base

import uuid


class Guest(Base):

    __tablename__ = "guests"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    # ------------------------------------------------------------------
    # Personal Information
    # ------------------------------------------------------------------

    name = Column(
        String(200),
        nullable=False,
    )

    mobile = Column(
        String(20),
        nullable=True,
    )

    email = Column(
        String(200),
        nullable=True,
    )

    date_of_birth = Column(
        Date,
        nullable=True,
    )

    gender = Column(
        String(20),
        nullable=True,
    )

    nationality = Column(
        String(100),
        nullable=True,
    )

    address = Column(
        Text,
        nullable=True,
    )

    # ------------------------------------------------------------------
    # Flags
    # ------------------------------------------------------------------

    is_foreign_national = Column(
        Boolean,
        nullable=False,
        default=False,
    )