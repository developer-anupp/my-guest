from providers.gemini_provider import extract_using_gemini

from normalizers.guest_normalizer import normalize_guest_data


async def extract_document_info(documents: list[str]):

    raw_response = await extract_using_gemini(documents)

    print("Raw response from Gemini:")
    print(raw_response)
    return raw_response
