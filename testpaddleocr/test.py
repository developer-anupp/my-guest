from paddleocr import PaddleOCR
from ollama import chat
import json
import re

from PIL import Image
import os
from prompts.document_extraction import DOCUMENT_EXTRACTION_PROMPT

IMAGE_PATH = "passport.jpg"
PROCESSED_IMAGE = "processed.jpg"

# Remove previous processed file if present
if os.path.exists(PROCESSED_IMAGE):
    os.remove(PROCESSED_IMAGE)
    print(f"Deleted old {PROCESSED_IMAGE}")

img = Image.open(IMAGE_PATH)

# remove transparency from PNG
img = img.convert("RGB")

# resize if image is huge
max_width = 1600

if img.width > max_width:

    ratio = max_width / img.width

    new_height = int(
        img.height * ratio
    )

    img = img.resize(
        (max_width, new_height)
    )

img.save(PROCESSED_IMAGE)

print(
    f"Created: {PROCESSED_IMAGE}"
)

IMAGE_PATH = PROCESSED_IMAGE



print("Loading OCR...")

ocr = PaddleOCR(
    use_doc_orientation_classify=True,
    use_doc_unwarping=True,
    use_textline_orientation=True,
    lang='en'
)

print("Running OCR...")

result = ocr.ocr(IMAGE_PATH)

texts=[]

# Extract OCR text
for page in result:

    if "rec_texts" in page:

        for text,score in zip(
            page["rec_texts"],
            page["rec_scores"]
        ):

            if score > .5:
                cleaned=text.strip()

                if cleaned:
                    texts.append(cleaned)


raw_text="\n".join(texts)

print("\n===== RAW OCR =====\n")
print(raw_text)



print("\nSending to LLM...\n")

prompt = DOCUMENT_EXTRACTION_PROMPT.format(
    ocr_text=raw_text
)

response = chat(
    model="phi3:mini",
    messages=[
        {
            "role":"user",
            "content":prompt
        }
    ]
)

result=response["message"]["content"]

print("\n===== LLM RESPONSE =====\n")
print(result)


# Optional cleanup
try:

    match=re.search(
        r"\{.*\}",
        result,
        re.DOTALL
    )

    if match:

        parsed=json.loads(
            match.group()
        )

        print("\n===== FINAL JSON =====\n")

        print(
            json.dumps(
                parsed,
                indent=4
            )
        )

except Exception as e:

    print(
        "JSON parse failed:",
        e
    )
