import { useNavigate } from "react-router-dom";

import { Camera, Upload, ClipboardPen } from "lucide-react";

import { useGuest } from "@src/context/GuestContext";
import { useState } from "react";
import CheckIn from "@src/components/CheckIn/CheckIn";
import { processDocument } from "@src/utils/processDocument";
import { ROUTES } from "@src/constants/routes";

export default function CheckInPrimaryGuest() {
  const navigate = useNavigate();

  const {
    updateGuestSession,
    updateGuest,
    guestSession: { primaryIDDocuments: documents },
    addPrimaryIDDocument,
    removePrimaryIDDocument,
  } = useGuest();

  const [loading, setLoading] = useState(false);

  const continueToRegistration = async () => {
    if (documents.length === 0) {
      alert("Please upload at least one identification document.");
      return;
    }
    setLoading(true);
    try {
      const documentList = documents.map((doc) => doc.document);
      const extractedResponse = await processDocument({
        documents: documentList,
      });

      const { success, data: extractedData } = extractedResponse;
      if (extractedResponse && success) {
        updateGuest(extractedData);

        navigate(ROUTES.GUEST_REGISTRATION);
      } else {
        alert("Document processing failed, please try again.");
      }
    } catch (err) {
      console.log("Process Document Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const continueToManualRegistration = () => {
    navigate(ROUTES.GUEST_REGISTRATION);
  };

  const dashboardTiles = [
    {
      title: (
        <p>
          Scan ID <span className="primaryGuest">{` (Primary Guest)`}</span>
        </p>
      ),
      subtitle: "Take one or more photos of the identification documents.",
      icon: <Camera size={42} />,
      documentSource: "CAMERA",
    },

    {
      title: (
        <p>
          Upload ID <span className="primaryGuest">{` (Primary Guest)`}</span>
        </p>
      ),
      subtitle: "Upload one or more document (images or PDF files).",
      icon: <Upload size={42} />,
    },
    {
      title: (
        <p>
          Manual Registration{" "}
          <span className="primaryGuest">{" (Primary Guest)"}</span>
        </p>
      ),

      subtitle:
        "Enter guest details manually without capturing identification documents.",

      icon: <ClipboardPen size={42} />,

      documentSource: "MANUAL",
      action: continueToManualRegistration,
    },
  ];

  console.log("documets. ", documents);

  return (
    <>
      {loading && (
        <div className="loadingOverlay">
          <div className="loaderCard">
            <div className="loaderSpinner" />{" "}
            <div className="loaderText">
              Extracting document information...{" "}
            </div>
          </div>
        </div>
      )}
      <CheckIn
        tiles={dashboardTiles}
        documents={documents}
        addDocument={addPrimaryIDDocument}
        removeDocument={removePrimaryIDDocument}
        dashboardHint={
          "Start by adding identification documents for the Primary Guest."
        }
        instructionHint={
          "Additional guest documents can be added later during check-in."
        }
        title={"Primary Guest Check-in"}
      />
      <div className="actionFooter">
        <button
          type="button"
          className="nextBtn"
          disabled={documents.length === 0}
          onClick={continueToRegistration}
        >
          Continue to Registration
        </button>
      </div>
    </>
  );
}
