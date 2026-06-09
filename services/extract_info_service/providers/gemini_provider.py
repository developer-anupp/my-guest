import os
import json
import base64

import google.generativeai as genai
from prompts.document_extraction import DOCUMENT_PROMPT

from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))


model = genai.GenerativeModel("gemini-3.5-flash")


async def extract_using_gemini(documents: list[str]):

    # parts = [DOCUMENT_PROMPT]
    # for document_base64 in documents:
    #     if not document_base64:
    #         continue

    #     header, content = document_base64.split(",", 1)

    #     mime_type = header.split(";")[0].replace("data:", "")

    #     file_bytes = base64.b64decode(content)

    #     parts.append(
    #         {
    #             "mime_type": mime_type,
    #             "data": file_bytes,
    #         }
    #     )

    # response = model.generate_content(parts)

    # text = response.text.strip()

    # Test sample resonse
    # text = '```json{"documentType": "Aadhaar Card","name": "Anup P","surname": "","gender": "Male","dateOfBirth": "17/12/1981","nationality": "Indian","passportNumber": "","address": "S/O: P N Peethambaran, P G bhavan Perinjarayil, Ayiroor, Ayroor-varkala, Chirayinkeezhu Thiruvananthapuram, Kerala 695310","phone": "9611480762"}```'
    text = {
        "name": "SHAMINDER KAUR SANDHU",
        "mobile": "",
        "email": "",
        "date_of_birth": "1996-08-26",
        "gender": "Female",
        "nationality": "INDIAN",
        "address": "SHER SINGH WALA, FARIDKOT, PUNJAB",
        "document_type": "Passport",
        "document_number": "N0461879",
        "document_path": "",
        "is_foreign_national": "false",
    }

    print("RAW GEMINI RESPONSE:")
    print(text)

    # remove markdown wrappers

    if "```json" in text:

        text = text.replace("```json", "").replace("```", "").strip()
        print("Removed ```json wrapper")
        print(text)

    elif "```" in text:

        text = text.replace("```", "").strip()
        print("Removed ``` wrapper")
        print(text)
    try:
        if isinstance(text, str):
            parsed = json.loads(text)
        else:
            parsed = text
        # print("Parsed Gemini Response:")
        # print(parsed)

        return parsed

    except Exception as err:

        print("JSON PARSE FAILED " + str(err))
        print(text)

        return {
            "documentType": "",
            "name": "",
            "surname": "",
            "gender": "",
            "dateOfBirth": "",
            "nationality": "",
            "passportNumber": "",
            "address": "",
            "phone": "",
        }
