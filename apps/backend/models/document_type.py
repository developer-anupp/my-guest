from sqlalchemy import (
    Column,
    String,
    Boolean,
    Integer,
)

from sqlalchemy.dialects.postgresql import UUID

from db.database import Base

import uuid


class DocumentType(Base):

    __tablename__ = "document_types"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    code = Column(
        String(50),
        nullable=False,
        unique=True,
    )

    name = Column(
        String(100),
        nullable=False,
    )

    is_identity_document = Column(
        Boolean,
        nullable=False,
        default=True,
    )

    display_order = Column(
        Integer,
        nullable=False,
        default=100,
    )

    is_active = Column(
        Boolean,
        nullable=False,
        default=True,
    )