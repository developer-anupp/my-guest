from db.guest_identity_document_repository import (
    create_guest_identity_document,
    update_document_path,
    get_guest_identity_documents
)

from db.checkin_identity_document_repository import (
    create_checkin_identity_document,
)

from utils.file_storage import (
    save_guest_document,
    delete_file,
)


class GuestDocumentService:

    def __init__(self, db):

        self.db = db
        self.saved_files = []

    # ---------------------------------------------------------
    # Public API
    # ---------------------------------------------------------

    def save_documents(
        self,
        guest_id,
        checkin_id,
        documents,
        document_role,
    ):

        if not documents:
            return

        guest_documents = []

        for document in documents:
            #
            # Existing Guest Document
            #
            if document.get("guestDocumentId"):
                self.link_document_to_checkin(

                    checkin_id=checkin_id,
                    guest_document_id=document.get(
                        "guestDocumentId"
                    ),
                    document_role=document_role,
                )

                continue
            #
            # Newly Uploaded Document
            #
            guest_document = self.save_new_document(
            guest_id=document.get(
                "guestId",
                guest_id,
            ),
            checkin_id=checkin_id,
            document=document,
            document_role=document_role,
        )

            guest_documents.append(
                guest_document
            )

        return guest_documents

    def save_new_document(
        self,
        guest_id,
        checkin_id,
        document,
        document_role,
    ):

        guest_document = self.create_guest_document(
            guest_id,
            document,
        )

        self.upload_document(
            guest_document.id,
            guest_id,
            document,
        )

        self.link_document_to_checkin(
            checkin_id=checkin_id,
            guest_document_id=guest_document.id,
            document_role=document_role,
        )

        return guest_document

    def link_document_to_checkin(
        self,
        checkin_id,
        guest_document_id,
        document_role,
    ):

        return create_checkin_identity_document(
            self.db,
            {
                "checkin_id": checkin_id,
                "guest_identity_document_id": guest_document_id,
                "document_role": document_role,
            },
        )

    # ---------------------------------------------------------
    # Internal helpers
    # ---------------------------------------------------------

    def create_guest_document(
        self,
        guest_id,
        document,
    ):

        return create_guest_identity_document(
            self.db,
            {
                "guest_id": guest_id,
                "document_type": document.get(
                    "documentType"
                ),
                "document_number": document.get(
                    "documentNumber"
                ),
                "mime_type": document.get(
                    "mimeType"
                ),
                "document_path": None,
            },
        )

    def upload_document(
        self,
        document_id,
        guest_id,
        document,
    ):

        document_path = save_guest_document(
            guest_id=guest_id,
            document_id=document_id,
            document=document.get(
                "content"
            ),
        )

        self.saved_files.append(
            document_path
        )

        update_document_path(
            self.db,
            document_id,
            document_path,
        )

        return document_path

    # ---------------------------------------------------------

    def register_saved_file(
        self,
        path,
    ):

        if path:
            self.saved_files.append(path)

    # ---------------------------------------------------------

    def cleanup(self):

        for file_path in self.saved_files:
            delete_file(file_path)

        self.saved_files.clear()
    
    def get_guest_documents(
        self,
        guest_id,
    ):

        return get_guest_identity_documents(
            self.db,
            guest_id,
        )