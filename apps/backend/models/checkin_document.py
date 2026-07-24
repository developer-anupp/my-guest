from sqlalchemy import (
    Column,
    DateTime,
    Boolean,
    String,
    ForeignKey,
)

from sqlalchemy.sql import func

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.orm import relationship

from db.database import Base

import uuid


class CheckInIdentityDocument(Base):

    __tablename__ = "check_in_identity_documents"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    checkin_id = Column(
        UUID(as_uuid=True),
        ForeignKey("check_ins.id"),
        nullable=False,
    )

    guest_identity_document_id = Column(
        UUID(as_uuid=True),
        ForeignKey("guest_identity_documents.id"),
        nullable=False,
    )

    document_role = Column(
        String(30),
        nullable=False,
        default="PRIMARY",
    )

    is_verified = Column(
        Boolean,
        nullable=False,
        default=False,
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

    created_by = Column(
        UUID(as_uuid=True),
        nullable=True,
    )

    updated_by = Column(
        UUID(as_uuid=True),
        nullable=True,
    )

    deleted_on = Column(
        DateTime(timezone=True),
        nullable=True,
    )

    deleted_by = Column(
        UUID(as_uuid=True),
        nullable=True,
    )

    checkin = relationship(
        "CheckIn",
        back_populates="identity_documents",
    )

    guest_identity_document = relationship(
        "GuestIdentityDocument",
        back_populates="checkins",
    )