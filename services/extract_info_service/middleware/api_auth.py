import os
from flask import request, jsonify

API_KEY = os.getenv("OCR_API_KEY", "dev-key")

def require_api_key(fn):

    def wrapper(*args, **kwargs):

        if request.headers.get("X-API-Key") != API_KEY:
            return jsonify({"error": "unauthorized"}), 401

        return fn(*args, **kwargs)

    wrapper.__name__ = fn.__name__
    return wrapper