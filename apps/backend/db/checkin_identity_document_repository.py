from models.checkin_document import (
    CheckInIdentityDocument,
)


def create_checkin_identity_document(
    db,
    data,
):

    record = CheckInIdentityDocument(**data)

    db.add(record)

    db.flush()

    db.refresh(record)

    return record


def get_checkin_documents(
    db,
    checkin_id,
):

    return (
        db.query(CheckInIdentityDocument)
        .filter(
            CheckInIdentityDocument.checkin_id == checkin_id
        )
        .all()
    )


def delete_checkin_document(
    db,
    checkin_document_id,
):

    record = (
        db.query(CheckInIdentityDocument)
        .filter(
            CheckInIdentityDocument.id == checkin_document_id
        )
        .first()
    )

    if record:

        db.delete(record)

        db.flush()