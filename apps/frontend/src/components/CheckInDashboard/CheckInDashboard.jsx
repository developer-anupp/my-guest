import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Camera, Upload } from "lucide-react";

import { useGuest } from "../../context/GuestContext";
import { processDocument } from "../../utils/processDocument";
import "./CheckInDashboard.css";

export default function CheckInDashboard() {
  const navigate = useNavigate();
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const { updateGuestSession } = useGuest();

  const fileInputRef = useRef(null);

  const cameraInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOpen, setCameraOpen] = useState(false);

  const [loading, setLoading] = useState(false);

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
  const openUpload = () => {
    fileInputRef.current?.click();
  };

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
        console.log("File Type:" + file.type);

        console.log("File Size:" + file.size);

        console.log("Source Type:" + sourceType);
        console.log("Document Length:" + event.target.result?.length);

        try {
          await processDocument({
            document,
            sourceType,
            updateGuestSession,
            navigate,
          });
        } catch (err) {
          console.log("Process Document Error:" + err);

          console.log(err || "Unable to process Image");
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

      reader.readAsDataURL(file);
    } catch (err) {
      console.log("Process Document Error:", err);

      console.log(err?.message || "Unable to process document");
    }
  };

  const handleCapture = async () => {
    console.log("is mobile " + isMobile);
    if (isMobile) {
      cameraInputRef.current?.click();
      return;
    }

    await openCamera();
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

      await processDocument({
        document,
        sourceType: "camera",
        updateGuestSession,
        navigate,
      });

      closeCamera();
    } catch (err) {
      console.error(err);
      console.log("Unable to process document " + err);
    } finally {
      setLoading(false);
    }
  };
  const dashboardTiles = [
    // {
    //   title: "Scan ID",

    //   subtitle: "Scan passport or ID document using optimized scan mode",

    //   icon: <ScanLine size={42} />,

    //   action: openCamera,
    // },

    {
      title: "Capture ID",

      subtitle: "Capture document directly using device camera",

      icon: <Camera size={42} />,

      action: handleCapture,
    },

    {
      title: "Upload ID",

      subtitle: "Upload passport or ID image from your device",

      icon: <Upload size={42} />,

      action: openUpload,
    },

    // {
    //   title: "Phone Search",

    //   subtitle: "Find returning guest using phone number",

    //   icon: <Search size={42} />,

    //   action: () => {
    //     console.log("Phone search pending");
    //   },
    // },

    // {
    //   title: "Booking Search",

    //   subtitle: "Retrieve guest using booking ID",

    //   icon: <Receipt size={42} />,

    //   action: () => {
    //     console.log("Booking search pending");
    //   },
    // },
  ];

  return (
    <div className="dashboardPage">
      {loading && (
        <div className="loadingOverlay">
          {" "}
          <div className="loaderCard">
            {" "}
            <div className="loaderSpinner" />
            ```
            <div className="loaderText">Extracting document information...</div>
          </div>
        </div>
      )}

      <div className="dashboardCard">
        <div className="welcome">
          <div className="mini">PHOENIX HOLIDAYS</div>

          <h1>Guest Check-In</h1>

          {/* <p>
            Premium AI-powered onboarding experience for seamless guest
            registration
          </p> */}
        </div>

        <div className="tileGrid">
          {dashboardTiles.map((tile, index) => {
            return (
              <div key={index} className="tile" onClick={tile.action}>
                <div className="iconWrap">{tile.icon}</div>
                <div className="tileContent">
                  <div className="tileTitle">{tile.title}</div>

                  <div className="tileSub">{tile.subtitle}</div>
                  {/* <div className="tileArrow">
                    <ArrowRight size={18} />
                  </div> */}
                </div>
              </div>
            );
          })}
        </div>

        <div className="footerText">AI POWERED GUEST EXPERIENCE PLATFORM</div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf"
        style={{
          display: "none",
        }}
        onChange={handleUpload}
      />

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{
          display: "none",
        }}
        onChange={handleUpload}
      />
      {cameraOpen && (
        <div className="cameraModal">
          <div className="cameraBox">
            <video ref={videoRef} autoPlay playsInline />

            <div className="cameraActions">
              <button
                className="captureBtn"
                onClick={captureImage}
                disabled={loading}
              >
                Capture
              </button>

              <button className="cancelBtn" onClick={closeCamera}>
                Cancel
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
    </div>
  );
}
