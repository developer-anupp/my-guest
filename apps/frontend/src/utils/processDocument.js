import { extractDocumentInfo } from "../api/extractionApi";

export async function processDocument({ documents }) {
  try {
    const extractionResponse = await extractDocumentInfo(documents);

    console.log("Extraction Response:", extractionResponse);
    console.log("Extracted Data:", extractionResponse.data);
    // if (extractionResponse && extractionResponse.success) {
    //   updateGuestSession({
    //     sourceType,
    //     capturedDocument: document.split(",")[1],
    //     extractedData: extractionResponse.data,
    //   });
    // }
    return extractionResponse;
  } catch (err) {
    console.log(err);

    console.log("Unable to process document");
  }
}
