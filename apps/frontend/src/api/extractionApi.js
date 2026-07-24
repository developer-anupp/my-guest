const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export async function extractDocumentInfo(documents) {
  const response = await fetch(`${API_BASE_URL}/extract`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      documents,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Document extraction failed.");
  }

  return data;
}
