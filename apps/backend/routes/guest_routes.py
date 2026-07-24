from flask import Blueprint
from flask import jsonify
from flask import request

from decorators.db_decorator import with_db_session

from services.registration.guest_service import (
    get_guest_by_mobile,
)

from services.registration.guest_document_service import (
    GuestDocumentService,
)
from services.registration.foreign_national_service import ForeignNationalService

guest_routes = Blueprint(
    "guest_routes",
    __name__,
)


@guest_routes.route(
    "/api/guests/search",
    methods=["GET"],
)
@with_db_session
def search_guest(db):

    mobile = request.args.get(
        "mobile"
    )

    guest = get_guest_by_mobile(
        mobile
    )

    if not guest:

        return jsonify(None)

    documents = GuestDocumentService(
        db
    ).get_guest_documents(
        guest.id
    )
    foreign_national = None

    if guest.is_foreign_national:

        foreign_national = (
            ForeignNationalService(
                db
            ).get_details(
                guest.id
            )
    )

    return jsonify(
        {
            "guest": {
                "guestId": str(guest.id),
                "name": guest.name,
                "mobile": guest.mobile,
                "email": guest.email,
                "dateOfBirth": guest.date_of_birth,
                "gender": guest.gender,
                "nationality": guest.nationality,
                "address": guest.address,
                "isForeignNational": guest.is_foreign_national,
            },
            "documents": [
                {
                    "guestDocumentId": str(
                        document.id
                    ),
                    "documentType": document.document_type,
                    "documentNumber": document.document_number,
                    "mimeType": document.mime_type,
                }
                for document in documents
            ],
            "foreignNational": (
            {
                "passportNumber": foreign_national.passport_number,
                "visaNumber": foreign_national.visa_number,
                "indiaAddress": foreign_national.india_address,
                "employedInIndia": foreign_national.employed_in_india,
            }
            if foreign_national
            else None
            ),
        }
    )


@guest_routes.route(
    "/api/guests/<uuid:guest_id>/documents",
    methods=["GET"],
)
@with_db_session
def get_guest_documents(
    db,
    guest_id,
):

    documents = GuestDocumentService(
        db
    ).get_guest_documents(
        guest_id
    )

    return jsonify(
        [
            {
                "id": str(document.id),
                "documentType": document.document_type,
                "documentNumber": document.document_number,
                "mimeType": document.mime_type,
                "documentPath": document.document_path,
            }
            for document in documents
        ]
    )