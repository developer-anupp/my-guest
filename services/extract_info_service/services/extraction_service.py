from providers.gemini_provider import extract_using_gemini

from normalizers.guest_normalizer import normalize_guest_data


async def extract_document_info(document: str):

    raw_response = await extract_using_gemini(document)

    print("Raw response from Gemini:")
    print(raw_response)
    normalized_response = normalize_guest_data(raw_response)
    print("Normalized response:")
    print(normalized_response)
    return normalized_response
