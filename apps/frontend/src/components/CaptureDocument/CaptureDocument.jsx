import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import PdfPreview from "@src/components/PdfPReview/PdfPreview";

export default function CaptureDocument({
  tiles,
  instructionHint,
  documents,
  addDocument,
  removeDocument,
}) {
  const navigate = useNavigate();

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [captureCount, setCaptureCount] = useState(0);

  const openUpload = () => {
    fileInputRef.current?.click();
  };

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: {
            ideal: "environment",
          },
        },
        audio: false,
      });

      streamRef.current = stream;

      setCameraOpen(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      console.error(err);
      console.log("Unable to access webcam");
    }
  };

  const closeCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    setCameraOpen(false);
  };

  const handleUpload = async (e) => {
    try {
      const file = e.target.files?.[0];

      if (!file) return;

      const sourceType =
        e.target === cameraInputRef.current ? "camera" : "upload";

      const reader = new FileReader();
      reader.onload = async (event) => {
        const document = event.target.result;
        addDocument({
          id: crypto.randomUUID(),
          name: file.name,
          type: file.type,
          sourceType,
          document,
        });
      };

      reader.readAsDataURL(file);
    } catch (err) {
      console.error("handleUpload() Error:", err);
    } finally {
      resetRefs();
    }
  };

  const handleCapture = async () => {
    if (isMobile) {
      cameraInputRef.current?.click();
      return;
    }

    await openCamera();
  };
  const resetRefs = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (cameraInputRef.current) {
      cameraInputRef.current.value = "";
    }
  };

  const captureImage = async () => {
    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      const context = canvas.getContext("2d");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      context.drawImage(video, 0, 0);

      const document = canvas.toDataURL("image/jpeg", 0.95);
      const captureNumber = captureCount + 1;
      addDocument({
        id: crypto.randomUUID(),
        name: `Capture ${captureNumber}`,
        type: "image/jpeg",
        sourceType: "camera",
        document,
      });

      setCaptureCount(captureNumber);

      console.log("Document added successfully");
    } catch (err) {
      console.error("captureImage() Error:", err);
    } finally {
      resetRefs();
    }
  };

  return (
    <>
      <div className="tileGrid">
        {tiles.map((tile, index) => (
          <div
            key={index}
            className="tile"
            onClick={
              tile.documentSource === "CAMERA"
                ? handleCapture
                : tile.documentSource === "MANUAL"
                  ? tile.action
                  : openUpload
            }
          >
            <div className="iconWrap">{tile.icon}</div>

            <div className="tileContent">
              <div className="tileTitle">{tile.title}</div>

              <div className="tileSub">{tile.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="instructionHint">{instructionHint}</div>

      {documents.length > 0 && (
        <div className="uploadedDocumentsSection">
          <h3>Uploaded Documents</h3>

          {documents.map((doc) => (
            <div key={doc.id} className="uploadedDocument">
              <div className="documentInfo">
                {doc.document && doc.type === "application/pdf" ? (
                  <PdfPreview
                    className={"documentThumbnail"}
                    base64Data={doc.document}
                  />
                ) : (
                  <img
                    src={doc.document}
                    alt={doc.name}
                    className="documentThumbnail"
                  />
                )}

                <div className="fileName">
                  <strong>{doc.name}</strong>
                </div>
              </div>

              <button type="button" onClick={() => removeDocument(doc.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf"
        style={{ display: "none" }}
        onChange={handleUpload}
      />

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: "none" }}
        onChange={handleUpload}
      />

      {cameraOpen && (
        <div className="cameraModal">
          <div className="cameraBox">
            <div className="cameraInstructions">
              Take all required document photos. Tap Done when finished.
            </div>

            <video ref={videoRef} autoPlay playsInline />

            <div className="cameraActions">
              <button className="captureBtn" onClick={captureImage}>
                Capture
              </button>

              <button className="doneBtn" onClick={closeCamera}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        style={{
          display: "none",
        }}
      />
    </>
  );
}
