import { useState } from "react";
import { uploadDocument } from "@src/api/documentApi";
import "./DocumentUploader.css";

export default function DocumentUploader() {
  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      console.log("Please select a file");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await uploadDocument(file, docType);
      setResult(data);
    } catch (err) {
      setResult({
        success: false,
        error: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader-card">
      <input
        className="input"
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <input
        className="input"
        type="text"
        placeholder="Doc type (passport/aadhaar)"
        value={docType}
        onChange={(e) => setDocType(e.target.value)}
      />

      <button className="btn" onClick={handleUpload} disabled={loading}>
        {loading ? "Processing..." : "Upload Document"}
      </button>

      {result && (
        <pre className="result-box">{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}
