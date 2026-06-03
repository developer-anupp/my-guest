from fastapi import APIRouter

from pydantic import BaseModel

from services.extraction_service import extract_document_info

router = APIRouter()


class ExtractRequest(BaseModel):

    document: str


@router.post("/extract")
async def extract(request: ExtractRequest):

    data = await extract_document_info(request.document)
    print("Final extracted data:")
    print(data)
    return {"success": True, "data": data}
