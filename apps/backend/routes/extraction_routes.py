from flask import Blueprint
from flask import request
from flask import jsonify

from apps.backend.services.common.extraction_service import extract_document

extraction_routes = Blueprint("extraction_routes", __name__)


@extraction_routes.route("/api/extract", methods=["POST"])
def extract():

    print("Received request for document extraction")
    data = request.get_json()

    documents = data.get("documents", [])
    if not documents:

        return jsonify({"success": False, "message": "Document missing"}), 400

    response = extract_document(documents)

    return jsonify(response)
