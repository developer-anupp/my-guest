from db.database import Base

from sqlalchemy import Column, String, Boolean, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID

import uuid


class ForeignNationalDetail(Base):
    __tablename__ = "foreign_national_details"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    guest_id = Column(
        UUID(as_uuid=True),
        ForeignKey("guests.id"),
        nullable=False,
    )

    passport_number = Column(String(100))

    visa_number = Column(String(100))

    india_address = Column(Text)

    employed_in_india = Column(Boolean, default=False)
