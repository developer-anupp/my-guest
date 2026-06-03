// const API_BASE_URL = "http://localhost:5001"; // Update with your backend URL

export async function extractDocumentInfo(document) {
  try {
    console.log("Extracting document info...");
    const response = await fetch(
      `/api/extract`,

      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          document,
        }),
      },
    );

    if (!response.ok) {
      throw new Error("Extraction failed :", response);
    }

    return await response.json();
  } catch (err) {
    console.log("Extraction Error:" + err);
    console.log(err);

    throw err;
  }
}
