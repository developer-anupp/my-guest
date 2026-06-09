import requests

EXTRACT_SERVICE_URL = "http://extract_info_service:8091/extract"
# EXTRACT_SERVICE_URL = "http://localhost:8091/extract"


def extract_document(documents):

    print("Sending request to extraction service")
    response = requests.post(EXTRACT_SERVICE_URL, json={"documents": documents})

    return response.json()
