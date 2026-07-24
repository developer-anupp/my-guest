import os
import base64

from constants.uploads import (
    REGISTRATION_UPLOAD_DIR,
    GUEST_UPLOAD_DIR,
)


# ---------------------------------------------------------
# Helpers
# ---------------------------------------------------------

def _ensure_directory(path):

    os.makedirs(path, exist_ok=True)


def _extract_file_content(base64_content):

    if "," in base64_content:

        metadata, encoded = base64_content.split(",", 1)

    else:

        metadata = ""

        encoded = base64_content

    return metadata, base64.b64decode(encoded)


def _extension_from_metadata(metadata):

    metadata = metadata.lower()

    if "image/png" in metadata:
        return "png"

    if "image/jpeg" in metadata:
        return "jpg"

    if "image/jpg" in metadata:
        return "jpg"

    if "application/pdf" in metadata:
        return "pdf"

    raise Exception(
        f"Unsupported document type : {metadata}"
    )


# ---------------------------------------------------------
# Signature
# ---------------------------------------------------------

def save_signature(
    financial_year,
    registration_number,
    signature,
):

    if not signature:

        return None

    metadata, content = _extract_file_content(
        signature
    )

    extension = _extension_from_metadata(
        metadata
    )

    directory = os.path.join(
        REGISTRATION_UPLOAD_DIR,
        financial_year,
        registration_number,
    )

    _ensure_directory(directory)

    file_path = os.path.join(
        directory,
        f"signature.{extension}",
    )

    with open(file_path, "wb") as file:

        file.write(content)

    return file_path


# ---------------------------------------------------------
# Guest Identity Documents
# ---------------------------------------------------------

def save_guest_document(
    guest_id,
    document_id,
    document,
):

    metadata, content = _extract_file_content(
        document
    )

    extension = _extension_from_metadata(
        metadata
    )

    directory = os.path.join(
        GUEST_UPLOAD_DIR,
        str(guest_id),
    )

    _ensure_directory(directory)

    file_path = os.path.join(
        directory,
        f"{document_id}.{extension}",
    )

    with open(file_path, "wb") as file:

        file.write(content)

    return file_path


# ---------------------------------------------------------
# Cleanup
# ---------------------------------------------------------

def delete_file(path):

    if path and os.path.exists(path):

        os.remove(path)