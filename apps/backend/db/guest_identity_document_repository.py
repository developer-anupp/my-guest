from models.guest_document import GuestIdentityDocument


def create_guest_identity_document(db, data):

    document = GuestIdentityDocument(**data)

    db.add(document)

    db.flush()

    db.refresh(document)

    return document


def get_guest_document(db, document_id):

    return (
        db.query(GuestIdentityDocument)
        .filter(
            GuestIdentityDocument.id == document_id
        )
        .first()
    )


def get_guest_documents(db, guest_id):

    return (
        db.query(GuestIdentityDocument)
        .filter(
            GuestIdentityDocument.guest_id == guest_id
        )
        .all()
    )


def update_document_path(
    db,
    document_id,
    document_path,
):

    document = get_guest_document(
        db,
        document_id,
    )

    if document is None:

        raise Exception("Document not found")

    document.document_path = document_path

    db.flush()

    db.refresh(document)

    return document


def delete_guest_document(
    db,
    document_id,
):

    document = get_guest_document(
        db,
        document_id,
    )

    if document is None:

        return

    db.delete(document)

    db.flush()


def get_guest_identity_documents(
    db,
    guest_id,
):

    return (

        db.query(
            GuestIdentityDocument
        ).filter(
            GuestIdentityDocument.guest_id == guest_id
        ).order_by(
            GuestIdentityDocument.created_at.desc()
        ).all()
    )