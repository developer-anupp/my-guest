import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Camera, Upload } from "lucide-react";

import { useGuest } from "@src/context/GuestContext";
import { processDocument } from "@src/utils/processDocument";
import "./CheckInDashboard.css";

export default function CheckInDashboard() {
  const navigate = useNavigate();

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const { updateGuestSession, uploadedDocuments, addDocument, removeDocument } =
    useGuest();

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOpen, setCameraOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  // const [uploadedDocuments, setUploadedDocuments] = useState([]);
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

  // const removeDocument = (id) => {
  //   setUploadedDocuments((prev) => prev.filter((doc) => doc.id !== id));
  // };

  const handleUpload = async (e) => {
    try {
      const file = e.target.files?.[0];

      if (!file) return;

      const sourceType =
        e.target === cameraInputRef.current ? "camera" : "upload";

      const reader = new FileReader();

      setLoading(true);

      reader.onload = async (event) => {
        const document = event.target.result;
        await extractGuestInfo(file.name, file.type, document, sourceType);
      };

      reader.readAsDataURL(file);
    } catch (err) {
      console.error("handleUpload() Error:", err);
    }
  };

  const handleCapture = async () => {
    if (isMobile) {
      cameraInputRef.current?.click();
      return;
    }

    await openCamera();
  };

  const extractGuestInfo = async (fileName, fileType, document, sourceType) => {
    try {
      const extractedResponse = await processDocument({
        document,
      });
      const { success, data: extractedData } = extractedResponse;
      if (extractedResponse && success) {
        addDocument({
          id: crypto.randomUUID(),
          name: fileName,
          type: fileType,
          sourceType,
          extractedData,
          document,
        });
      } else {
        alert("Document processing failed, please try again.");
      }
    } catch (err) {
      console.log("Process Document Error:", err);
    } finally {
      setLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      if (cameraInputRef.current) {
        cameraInputRef.current.value = "";
      }
    }
  };
  const captureImage = async () => {
    try {
      setLoading(true);

      const video = videoRef.current;
      const canvas = canvasRef.current;

      const context = canvas.getContext("2d");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      context.drawImage(video, 0, 0);

      const document = canvas.toDataURL("image/jpeg", 0.95);
      await extractGuestInfo(
        `Capture ${captureNumber}`,
        "image/jpeg",
        document,
        "camera",
      );

      const captureNumber = captureCount + 1;
      setCaptureCount(captureNumber);

      console.log("Document added successfully");
    } catch (err) {
      console.error("captureImage() Error:", err);
    }
  };

  const continueToRegistration = () => {
    if (uploadedDocuments.length === 0) {
      alert("Please upload at least one identification document.");
      return;
    }

    updateGuestSession({
      uploadedDocuments,
      documentsUploaded: true,
    });

    navigate("/guest-registration");
  };

  const dashboardTiles = [
    {
      title: (
        <p>
          Capture ID <span className="primaryGuest">{` (Primary Guest)`}</span>
        </p>
      ),
      subtitle: "Take one or more photos of the identification documents.",
      icon: <Camera size={42} />,
      action: handleCapture,
    },

    {
      title: (
        <p>
          Upload ID <span className="primaryGuest">{` (Primary Guest)`}</span>
        </p>
      ),
      subtitle: "Upload one or more document images or PDF files.",
      icon: <Upload size={42} />,
      action: openUpload,
    },
  ];
  console.log("uploaded ", uploadedDocuments);

  return (
    <div className="dashboardPage">
      {loading && (
        <div className="loadingOverlay">
          {" "}
          <div className="loaderCard">
            {" "}
            <div className="loaderSpinner" />{" "}
            <div className="loaderText">
              Extracting document information...{" "}
            </div>{" "}
          </div>{" "}
        </div>
      )}

      <div className="dashboardCard">
        <div className="welcome">
          <div className="mini">PHOENIX HOLIDAYS</div>

          <h1>Guest Check-In</h1>
          <p className="dashboardHint">
            Start by adding identification documents for the Primary Guest.
          </p>
        </div>

        <div className="tileGrid">
          {dashboardTiles.map((tile, index) => (
            <div key={index} className="tile" onClick={tile.action}>
              <div className="iconWrap">{tile.icon}</div>

              <div className="tileContent">
                <div className="tileTitle">{tile.title}</div>

                <div className="tileSub">{tile.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="instructionHint">
          Additional guest documents can be added later during check-in.
        </div>

        {uploadedDocuments.length > 0 && (
          <div className="uploadedDocumentsSection">
            <h3>Uploaded Documents</h3>

            {uploadedDocuments.map((doc) => (
              <div key={doc.id} className="uploadedDocument">
                <div className="documentInfo">
                  {doc.document && (
                    <img
                      src={doc.document}
                      alt={doc.name}
                      className="documentThumbnail"
                    />
                  )}

                  <div>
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

        <div className="footerText">AI POWERED GUEST EXPERIENCE PLATFORM</div>
      </div>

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
              <button
                className="captureBtn"
                onClick={captureImage}
                disabled={loading}
              >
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
      <div className="actionFooter">
        <button
          type="button"
          className="nextBtn"
          disabled={uploadedDocuments.length === 0}
          onClick={continueToRegistration}
        >
          Continue to Registration
        </button>
      </div>
    </div>
  );
}
