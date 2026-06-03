from paddleocr import PaddleOCR
import json
import re

IMAGE_PATH = "passport.jpg"

print("Loading OCR...")

ocr = PaddleOCR(
    use_doc_orientation_classify=True,
    use_doc_unwarping=True,
    use_textline_orientation=True,
    lang="en"
)

print("Running OCR...")

result = ocr.ocr(IMAGE_PATH)

# ---------- Extract raw OCR text ----------

texts = []

for page in result:

    if "rec_texts" in page:

        page_texts = page["rec_texts"]
        scores = page["rec_scores"]

        for text, score in zip(page_texts, scores):

            if score > 0.5:
                texts.append(text)

print("\n===== RAW OCR =====\n")

for t in texts:
    print(t)

raw = "\n".join(texts)

# ---------- Structured extraction ----------

data = {
    "documentType": "Passport",
    "passportNumber":"",
    "surname":"",
    "givenName":"",
    "nationality":"",
    "gender":"",
    "dob":"",
    "issueDate":"",
    "expiryDate":"",
    "mrzLine1":"",
    "mrzLine2":""
}

for i, text in enumerate(texts):

    current = text.strip()

    # passport number
    if "Passport No" in current:
        if i + 1 < len(texts):
            data["passportNumber"] = texts[i+1]

    # surname
    elif "Surname" in current:
        if i + 1 < len(texts):
            data["surname"] = texts[i+1]

    # given name
    elif "Given Name" in current:
        if i + 1 < len(texts):
            data["givenName"] = texts[i+1]

    # nationality
    elif "Nationality" in current:
        if i + 2 < len(texts):
            data["nationality"] = texts[i+2]

    # gender
    elif "Sex" in current:
        if i + 3 < len(texts):
            data["gender"] = texts[i+3]

    # MRZ lines
    elif current.startswith("P<"):
        data["mrzLine1"] = current

    elif re.match(r"^[A-Z0-9<]{30,}$", current):
        data["mrzLine2"] = current


# ---------- extract dates ----------

dates = re.findall(
    r"\d{2}/\d{2}/\d{4}",
    raw
)

if len(dates)>=3:

    data["dob"] = dates[0]
    data["issueDate"] = dates[1]
    data["expiryDate"] = dates[2]


# ---------- cleanup ----------

for key,val in data.items():

    if isinstance(val,str):

        data[key]=val.strip()


print("\n")
print("="*50)
print("FINAL JSON")
print("="*50)

print(
    json.dumps(
        data,
        indent=4
    )
)