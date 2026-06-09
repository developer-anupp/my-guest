from sqlalchemy import Column, String, Integer, Numeric, Date, Text
from sqlalchemy.dialects.postgresql import UUID
from db.database import Base

import uuid


class CheckIn(Base):
    __tablename__ = "check_ins"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)

    registration_number = Column(String(30), unique=True)

    guest_id = Column(UUID(as_uuid=True), nullable=False)

    status = Column(String(30))

    arrival_date = Column(Date)

    departure_date = Column(Date)

    arriving_from = Column(String(200))

    proceeding_to = Column(String(200))

    purpose = Column(String(200))

    booked_by = Column(String(200))

    payment_details = Column(String(200))

    room_no = Column(String(50))

    pax = Column(Integer)

    tariff = Column(Numeric(10, 2))

    plan = Column(String(100))

    advance_amount = Column(Numeric(10, 2))

    receipt_no = Column(String(100))

    bill_no = Column(String(100))

    signature_path = Column(String(500))

    status = Column(String(30))
