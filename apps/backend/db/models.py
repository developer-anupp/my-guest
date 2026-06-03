from sqlalchemy import Column, String, Date, DateTime, Text, ForeignKey

from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import declarative_base

import uuid
from datetime import datetime

Base = declarative_base()


class Guest(Base):

    __tablename__ = "guests"

    guest_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    given_name = Column(String(100))

    surname = Column(String(100))

    phone = Column(String(20), unique=True)

    email = Column(String(255))

    nationality = Column(String(100))

    date_of_birth = Column(Date)

    gender = Column(String(20))

    created_at = Column(DateTime, default=datetime.utcnow)

    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
