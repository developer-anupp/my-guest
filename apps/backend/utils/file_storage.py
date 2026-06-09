import os
import uuid
import base64

from constants.uploads import SIGNATURE_UPLOAD_DIR

UPLOAD_ROOT = "uploads"


def save_base64_file(base64_data, upload_path, extension="png"):
    """
    Saves a base64 encoded file and returns relative file path.

    Example:
        save_base64_file(signature, "signatures")
        -> uploads/signatures/550e8400-e29b-41d4-a716-446655440000.png
    """

    if not base64_data:
        return None

    upload_dir = upload_path

    os.makedirs(upload_dir, exist_ok=True)

    if "," in base64_data:
        _, encoded = base64_data.split(",", 1)
    else:
        encoded = base64_data

    file_name = f"{uuid.uuid4()}.{extension}"

    file_path = os.path.join(upload_dir, file_name)

    with open(file_path, "wb") as file:
        file.write(base64.b64decode(encoded))

    return file_path


def save_signature(signature_data):
    return save_base64_file(
        base64_data=signature_data,
        upload_path=SIGNATURE_UPLOAD_DIR,
        extension="png",
    )
