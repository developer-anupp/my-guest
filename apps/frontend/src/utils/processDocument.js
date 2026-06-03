import { extractDocumentInfo } from "../api/extractionApi";

export async function processDocument({
  document,
  sourceType,
  updateGuestSession,
  navigate,
}) {
  try {
    const extractionResponse = await extractDocumentInfo(document);

    console.log("Extraction Response:", extractionResponse);
    console.log("Extracted Data:", extractionResponse.data);
    if (extractionResponse && extractionResponse.success) {
      updateGuestSession({
        sourceType,
        capturedDocument: document,
        extractedData: extractionResponse.data,
      });

      navigate("/guest-registration");
    }
  } catch (err) {
    console.log(err);

    console.log("Unable to process document");
  }
}
