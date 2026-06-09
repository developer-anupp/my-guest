export function extractGuestDataFromDocuments(uploadedDocuments) {
  const extractedData = uploadedDocuments.reduce((merged, doc) => {
    const current = doc.extractedData || {};

    Object.entries(current).forEach(([key, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        value !== "" &&
        !merged[key]
      ) {
        merged[key] = value;
      }
    });

    return merged;
  }, {});
  return extractedData;
}
