from decimal import Decimal


class CheckInMapper:

    @staticmethod
    def to_dict(
        checkin,
        guest_identity_documents=None,
    ):

        if checkin is None:
            return None

        guest = checkin.guest
        room = checkin.room

        guest_identity_documents = sorted(
            guest_identity_documents or [],
            key=lambda guest_identity_document: guest_identity_document.display_order,
        )

        return {

            "id": str(checkin.id),

            "registrationNumber": checkin.registration_number,

            "financialYear": checkin.financial_year,

            "status": checkin.status,

            # ---------------------------------------------------------
            # Guest
            # ---------------------------------------------------------

            "guest": {

                "id": str(guest.id),

                "name": guest.name,

                "mobile": guest.mobile,

                "email": guest.email,

                "dateOfBirth": guest.date_of_birth,

                "gender": guest.gender,

                "nationality": guest.nationality,

                "address": guest.address,

                "isForeignNational": guest.is_foreign_national,

            } if guest else None,

            # ---------------------------------------------------------
            # Current Identity Documents
            # ---------------------------------------------------------

            "guestIdentityDocuments": [

                {

                    "id": str(guest_identity_document.id),

                    "documentType": guest_identity_document.document_type,

                    "documentNumber": guest_identity_document.document_number,

                    "pageName": guest_identity_document.page_name,

                    "documentPath": guest_identity_document.document_path,

                    "displayOrder": guest_identity_document.display_order,

                }

                for guest_identity_document in guest_identity_documents

            ],

            # ---------------------------------------------------------
            # Room
            # ---------------------------------------------------------

            "room": {

                "id": str(room.id),

                "roomNo": room.room_no,

                "roomType": room.room_type,

                "floor": room.floor,

                "maxOccupancy": room.max_occupancy,

                "isActive": room.is_active,

            } if room else None,

            # ---------------------------------------------------------
            # Stay
            # ---------------------------------------------------------

            "stay": {

                "arrivalDate": checkin.checked_in_on,
                "expectedCheckOutDate" : checkin.expected_check_out_date,

                "departureDate": checkin.checked_out_on,

                "arrivingFrom": checkin.arriving_from,

                "proceedingTo": checkin.proceeding_to,

            },

            # ---------------------------------------------------------
            # Booking
            # ---------------------------------------------------------

            "booking": {

                "purpose": checkin.purpose,

                "bookedBy": checkin.booked_by,

            },

            # ---------------------------------------------------------
            # Billing
            # ---------------------------------------------------------

            "billing": {

                "paymentDetails": checkin.payment_details,

                "tariff": (
                    float(checkin.tariff)
                    if isinstance(checkin.tariff, Decimal)
                    else checkin.tariff
                ),

                "plan": checkin.plan,

                "advanceAmount": (
                    float(checkin.advance_amount)
                    if isinstance(checkin.advance_amount, Decimal)
                    else checkin.advance_amount
                ),

                "receiptNo": checkin.receipt_no,

                "billNo": checkin.bill_no,

            },

            # ---------------------------------------------------------
            # Occupancy
            # ---------------------------------------------------------

            "occupancy": {

                "pax": checkin.pax,

            },

            # ---------------------------------------------------------
            # Signature
            # ---------------------------------------------------------

            "signature": {

                "path": checkin.signature_path,

            },

            # ---------------------------------------------------------
            # Audit
            # ---------------------------------------------------------

            "audit": {

                "createdOn": checkin.created_on,

                "updatedOn": checkin.updated_on,

            },

        }