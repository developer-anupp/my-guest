from sqlalchemy import (
    Column,
    String,
    Integer,
    ForeignKey,
    DateTime,
)

from sqlalchemy.sql import func

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.orm import relationship

from db.database import Base

import uuid

from db.database import Base

import uuid


class GuestIdentityDocument(Base):

    __tablename__ = "guest_identity_documents"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    guest_id = Column(
        UUID(as_uuid=True),
        ForeignKey("guests.id"),
        nullable=False,
    )

    guest = relationship(
        "Guest",
        lazy="joined",
    )

    checkins = relationship(
        "CheckInIdentityDocument",
        back_populates="guest_identity_document",
    )

    document_type = Column(
        String(100),
        nullable=False,
    )

    document_number = Column(
        String(100),
        nullable=True,
    )
    mime_type = Column(
        String(100),
        nullable=False,
    )

    document_path = Column(
        String(500),
        nullable=True,
    )
    page_name = Column(
        String(100),
        nullable=True,
    )

    created_on = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    updated_on = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
        onupdate=func.now(),
    )