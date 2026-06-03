import os
import json
import base64

import google.generativeai as genai

from dotenv import load_dotenv

load_dotenv()


genai.configure(api_key=os.getenv("GEMINI_API_KEY"))


model = genai.GenerativeModel("gemini-3.5-flash")


PROMPT = """

Extract guest information from the provided ID document.

Return ONLY valid JSON.

Fields:

{
  "documentType":"",
  "name":"",
  "surname":"",
  "gender":"",
  "dateOfBirth":"",
  "nationality":"",
  "passportNumber":"",
  "address":"",
  "phone":""
}

If field unavailable return empty string.

"""


async def extract_using_gemini(document_base64: str):

    header, content = document_base64.split(",", 1)

    mime_type = header.split(";")[0].replace("data:", "")

    file_bytes = base64.b64decode(content)

    # response = model.generate_content(
    #     [
    #         PROMPT,
    #         {
    #             "mime_type": mime_type,
    #             "data": file_bytes,
    #         },
    #     ]
    # )

    # text = response.text.strip()

    # Test sample resonse
    text = '```json{"documentType": "Aadhaar Card","name": "Anup P","surname": "","gender": "Male","dateOfBirth": "17/12/1981","nationality": "Indian","passportNumber": "","address": "S/O: P N Peethambaran, P G bhavan Perinjarayil, Ayiroor, Ayroor-varkala, Chirayinkeezhu Thiruvananthapuram, Kerala 695310","phone": "9611480762"}```'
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

        parsed = json.loads(text)
        print("Parsed Gemini Response:")
        print(parsed)

        return parsed

    except Exception as err:

        print("JSON PARSE FAILED")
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
