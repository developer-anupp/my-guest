from datetime import datetime, timezone

from db.checkin_repository import (
    create_checkin,
    update_checkin,
    checkout_guest,
)

from db.registration_repository import (
    get_next_registration_number,
)

from apps.backend.services.rooms.room_service import (
    RoomService,
)

from apps.backend.services.registration.guest_document_service import (
    GuestDocumentService,
)

from utils.financial_year import (
    get_financial_year,
)

from utils.file_storage import (
    save_signature,
    delete_file,
)


class CheckInService:

    def __init__(self, db):

        self.db = db

    # ---------------------------------------------------------
    # Checkout
    # ---------------------------------------------------------

    def checkout_guest(self, checkin_id):

        checkin = checkout_guest(
            self.db,
            checkin_id,
        )

        if checkin.room_id:
            RoomService(self.db).mark_room_dirty(
                checkin.room_id
            )

        self.db.commit()

        return checkin

    # ---------------------------------------------------------
    # Registration
    # ---------------------------------------------------------

    def save_checkin(self, payload):

        form = payload.get(
            "registrationForm",
            {},
        )
        financial_year = get_financial_year()
        registration_number = (
            get_next_registration_number()
        )

        document_service = GuestDocumentService(
            self.db
        )
        signature_path = None

        try:

            # -------------------------------------------------
            # Create Check-In
            # -------------------------------------------------

            checkin_data = {

                "guest_id":
                    payload.get("guestId"),

                "registration_number":
                    registration_number,

                "financial_year":
                    financial_year,

                "status":
                    payload.get("status"),

                "checked_in_on":
                    datetime.now(
                        timezone.utc
                    ),

                "expected_check_out_date":
                    form.get(
                        "departureDate"
                    ),

                "arriving_from":
                    form.get(
                        "arrivingFrom"
                    ),

                "proceeding_to":
                    form.get(
                        "proceedingTo"
                    ),

                "purpose":
                    form.get(
                        "purpose"
                    ),

                "booked_by":
                    form.get(
                        "bookedBy"
                    ),

                "payment_details":
                    form.get(
                        "paymentDetails"
                    ),

                "room_id":
                    form.get(
                        "roomId"
                    ),

                "pax":
                    form.get(
                        "pax"
                    ),

                "tariff":
                    form.get(
                        "tariff"
                    ),

                "plan":
                    form.get(
                        "plan"
                    ),

                "advance_amount":
                    form.get(
                        "advanceAmount"
                    ),

                "receipt_no":
                    form.get(
                        "receiptNo"
                    ),

                "bill_no":
                    form.get(
                        "billNo"
                    ),
            }

            checkin = create_checkin(
                self.db,
                checkin_data,
            )

            # -------------------------------------------------
            # Save Signature
            # -------------------------------------------------

            signature = payload.get(
                "signature"
            )

            if signature:
                signature_path = save_signature(
                    financial_year=financial_year,
                    registration_number=registration_number,
                    signature=signature,
                )

                checkin.signature_path = (
                    signature_path
                )

                document_service.register_saved_file(
                    signature_path
                )

            # -------------------------------------------------
            # Primary Documents
            # -------------------------------------------------

            document_service.save_documents(

                guest_id=payload.get(
                    "guestId"
                ),
                checkin_id=checkin.id,
                documents=payload.get(
                    "primaryIDDocuments",
                    [],
                ),
                document_role="PRIMARY",
            )

            # -------------------------------------------------
            # Additional Documents
            # -------------------------------------------------

            document_service.save_documents(

                guest_id=payload.get(
                    "guestId"
                ),
                checkin_id=checkin.id,
                documents=payload.get(
                    "additionalIDDocuments",
                    [],
                ),
                document_role="ADDITIONAL",

            )

            # -------------------------------------------------
            # Occupy Room
            # -------------------------------------------------

            if checkin.room_id:
                RoomService(self.db).mark_room_occupied(
                    checkin.room_id
                )

            # -------------------------------------------------

            self.db.flush()
            self.db.refresh(checkin)

            return checkin

        except Exception:

            document_service.cleanup()

            if signature_path:
                delete_file(signature_path)

            raise
    # ---------------------------------------------------------
    # Update
    # ---------------------------------------------------------

    def update_checkin_details(
        self,
        checkin_id,
        payload,
    ):

        allowed_fields = {
            "status",
            "departure_date",
            "room_id",
            "pax",
            "tariff",
            "plan",
            "advance_amount",
            "receipt_no",
            "bill_no",
            "payment_details",
        }

        update_data = {

            field: payload[field]

            for field in allowed_fields
            if field in payload

        }

        checkin = update_checkin(

            self.db,
            checkin_id,
            update_data,

        )

        self.db.commit()

        return checkin