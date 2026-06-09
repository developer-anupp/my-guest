from sqlalchemy import Column, String, Boolean, Text, Date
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

    name = Column(String(200), nullable=False)

    mobile = Column(String(20))

    email = Column(String(200))

    date_of_birth = Column(Date)

    gender = Column(String(20))

    nationality = Column(String(100))

    address = Column(Text)

    document_type = Column(String(50))

    document_number = Column(String(100))

    document_path = Column(Text)

    is_foreign_national = Column(
        Boolean,
        default=False,
    )
