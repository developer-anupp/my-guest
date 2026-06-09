import { useGuest } from "@src/context/GuestContext";
import { useRef, useState } from "react";
import "./GuestRegistration.css";
import ForeignNationalSection from "./sections/ForeignNationalSection";
import GuestInfoSection from "./sections/GuestInfoSection";
import SignatureSection from "./sections/SignatureSection";
import TermsSection from "./sections/TermsSection";
import { saveGuest } from "@src/api/guestApi";
import { useNavigate } from "react-router-dom";
import { CheckInStatus } from "@src/constants/checkInStatus";
import { ROUTES } from "@src/constants/routes";

export default function GuestRegistration() {
  const { uploadedDocuments, updateGuestSession, guestSession, setWorkflow } =
    useGuest();
  const navigate = useNavigate();
  // const extractedData = extractGuestDataFromDocuments(uploadedDocuments) || {};
  const [form, setForm] = useState(guestSession.guest);

  const signatureRef = useRef(null);
  const signatureContainerRef = useRef(null);
  const [signatureError, setSignatureError] = useState("");
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   setForm((prev) => ({
  //     ...prev,

  //     name: extractedData.name || prev.name,

  //     nationality: extractedData.nationality || prev.nationality,

  //     passportNumber: extractedData.passportNumber || prev.passportNumber,

  //     address: extractedData.address || prev.address,

  //     mobile: extractedData.phone || prev.mobile,
  //     email: extractedData.email || prev.email,
  //     signature: extractedData.signature || prev.signature,
  //   }));
  // }, [extractedData]);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,

      [name]: value,
    }));
  };

  const handleClearSignature = () => {
    signatureRef.current?.clear();
    setSignatureError("");
    setForm((prev) => ({
      ...prev,
      signature: "",
    }));
  };

  const handleNext = async () => {
    try {
      if (signatureRef.current?.isEmpty()) {
        setSignatureError("Guest signature is required for check-in.");
        signatureContainerRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }
      setSignatureError("");
      setLoading(true);

      const signatureImage = signatureRef.current?.toDataURL("image/png");

      const payload = {
        ...form,
        ...guestSession.extractedData,
        capturedDocument: guestSession.capturedDocument,
      };

      const guestResponse = await saveGuest(payload);

      // Step 2 - Save Check-In

      const checkInPayload = {
        guestId: guestResponse.guestId,

        registrationForm: {
          ...form,
        },

        signature: signatureImage,

        status: CheckInStatus.CHECKED_IN,
      };

      const checkInResponse = {}; //await saveCheckIn(checkInPayload);

      // Step 3 - Declaration Page
      setWorkflow((prev) => ({
        ...prev,
        registrationCompleted: true,
      }));
      updateGuestSession({
        guest: {
          ...guestSession.guest,
          ...form,
          signature: signatureImage,
        },
      });

      navigate(ROUTES.DECLARATION, {
        state: {
          guest: guestResponse,
          checkIn: checkInResponse,
        },
      });
    } catch (err) {
      console.error(err);
      alert(err.message || "Unable to save registration");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="sheet a4">
      {/* HEADER */}

      <div className="top">
        <div className="leftHeader">
          <div className="logoWrap">
            <div className="logo">
              PHOENIX
              <span>Holidays</span>
            </div>

            <div className="addr">
              38/1184 Balakrishna Menon Road
              <br />
              Edapally, Cochin - 682024
              <br />
              Phone : 98950 53408
              <br />
              Email : phoenixholidays2018@gmail.com
            </div>
          </div>
        </div>

        <div className="check">
          <div>Parking at Owners Risk</div>
          <div>Check in &nbsp;&nbsp; - 12:00 PM</div>
          <div>Check out - 11:00 AM</div>
        </div>

        <div className="cardSection">
          <div>No.</div>
          <div className="cardNo">626</div>
        </div>
      </div>

      <div className="title">GUEST REGISTRATION CARD</div>

      <table className="mainTable">
        <tbody>
          <GuestInfoSection form={form} onChange={onChange} />
        </tbody>
      </table>

      <ForeignNationalSection form={form} onChange={onChange} />

      <TermsSection />

      <div
        ref={signatureContainerRef}
        className={`signatureContainer ${
          signatureError ? "signatureErrorFocus" : ""
        }`}
      >
        <SignatureSection
          signatureRef={signatureRef}
          onClearSignature={handleClearSignature}
        />
      </div>
      {signatureError && (
        <div className="signatureErrorBanner">{signatureError}</div>
      )}

      <table className="bottomTable">
        <tbody>
          <tr>
            <td>Room No.</td>
            <td>Pax</td>
            <td>Tariff</td>
            <td>Plan</td>
            <td>Advance</td>
            <td>Receipt No.</td>
            <td>Bill No.</td>
            <td>FOM</td>
          </tr>

          <tr>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
            <td>
              <input />
            </td>
          </tr>
        </tbody>
      </table>

      <div className="actionFooter">
        <button
          type="button"
          className="nextBtn"
          onClick={handleNext}
          disabled={loading}
        >
          {loading ? "Saving..." : "Continue to Declaration"}
        </button>
      </div>
    </div>
  );
}
