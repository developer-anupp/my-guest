import { useNavigate } from "react-router-dom";

import { Camera, Upload } from "lucide-react";

import { useGuest } from "@src/context/GuestContext";
import { useState } from "react";
import CheckIn from "../CheckIn/CheckIn";

export default function CheckInAdditionalGuest() {
  const navigate = useNavigate();

  const {
    updateGuestSession,
    updateGuest,
    guestSession: { additionalIDDocuments: documents },
    addAdditionalIDDocument,
    removeAdditionalIDDocument,
  } = useGuest();

  const [loading, setLoading] = useState(false);

  const continueToCheckIn = async () => {
    // navigate(ROUTES.GUEST_REGISTRATION);
  };

  const dashboardTiles = [
    {
      title: (
        <p>
          Scan ID{" "}
          <span className="primaryGuest">{` (Accompanying Guest)`}</span>
        </p>
      ),
      subtitle: "Take one or more photos of the identification documents.",
      icon: <Camera size={42} />,
      documentSource: "CAMERA",
    },

    {
      title: (
        <p>
          Upload ID{" "}
          <span className="primaryGuest">{` (Accompanying Guest)`}</span>
        </p>
      ),
      subtitle: "Upload one or more document (images/PDF files).",
      icon: <Upload size={42} />,
    },
  ];

  console.log("documets. ", documents);

  return (
    <>
      {loading && (
        <div className="loadingOverlay">
          <div className="loaderCard">
            <div className="loaderSpinner" />{" "}
            <div className="loaderText">{"Please wait..."}</div>
          </div>
        </div>
      )}
      <CheckIn
        tiles={dashboardTiles}
        documents={documents}
        addDocument={addAdditionalIDDocument}
        removeDocument={removeAdditionalIDDocument}
        dashboardHint={
          "If you have accompanying guests, you may upload their ID documents now or continue to complete check-in."
        }
        instructionHint={""}
        title={"Traveling with family/friends ?"}
      />
      <div className="actionFooter">
        <button type="button" className="nextBtn" onClick={continueToCheckIn}>
          Complete Check-in
        </button>
      </div>
    </>
  );
}
