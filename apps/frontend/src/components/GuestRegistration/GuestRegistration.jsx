import { useGuest } from "@src/context/GuestContext";
import { useRef, useState, useEffect } from "react";

import "./GuestRegistration.css";

import ForeignNationalSection from "./sections/ForeignNationalSection";
import GuestInfoSection from "./sections/GuestInfoSection";
import SignatureSection from "./sections/SignatureSection";
import TermsSection from "./sections/TermsSection";

import { useNavigate } from "react-router-dom";

import { REG_FORM_FILLED } from "@src/constants/checkInStatus";
import { ROUTES } from "@src/constants/routes";

// TODO :
// 1. add ref or fom , callback for clear sign
export default function GuestRegistration({ readOnly = false }) {
  const { updateGuestSession, guestSession, setWorkflow } = useGuest();

  const navigate = useNavigate();

  // const [form, setForm] = useState(guestSession.guest);
  const [form, setForm] = useState(guestSession.guest);

  const signatureRef = useRef(null);

  const signatureContainerRef = useRef(null);

  const [signatureError, setSignatureError] = useState("");

  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    if (readOnly) return;

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,

      [name]: value,
    }));
  };

  useEffect(() => {
    setForm({
      ...(guestSession.guest || {}),

      ...(guestSession.registrationForm || {}),
    });
  }, [guestSession.guest, guestSession.registrationForm]);

  const handleClearSignature = () => {
    if (readOnly) return;

    signatureRef.current?.clear();

    setSignatureError("");

    setForm((prev) => ({
      ...prev,

      signature: "",
    }));
  };

  const handleNext = async () => {
    if (readOnly) return;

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

      console.log("Payload for save guest ", payload);
      const guestResponse = {}; //await saveGuest(payload);

      const checkInPayload = {
        guestId: guestResponse.guestId,

        ...form,

        signature: signatureImage,

        status: REG_FORM_FILLED,
      };

      console.log("CHECK IN PAYLOAD ", checkInPayload);
      const checkInResponse = {}; //await saveCheckIn(checkInPayload);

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
    <div className="guestRegistrationPage sheet a4">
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
          <div>Check in - 12:00 PM</div>
          <div>Check out - 11:00 AM</div>
        </div>

        <div className="cardSection">
          <div>No.</div>
          <div className="cardNo">{form.registrationNumber || "TBD"}</div>
        </div>
      </div>
      <div className="title">GUEST REGISTRATION CARD</div>

      <table className="mainTable">
        <tbody>
          <GuestInfoSection
            form={form}
            onChange={onChange}
            readOnly={readOnly}
          />
        </tbody>
      </table>

      <ForeignNationalSection
        form={form}
        onChange={onChange}
        readOnly={readOnly}
      />

      <TermsSection />

      <div
        ref={signatureContainerRef}
        className={`signatureContainer ${
          signatureError ? "signatureErrorFocus" : ""
        }`}
      >
        <SignatureSection
          signatureRefGuest={signatureRef}
          onClearGuestSignature={handleClearSignature}
          readOnly={readOnly}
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
              <input
                name="roomNo"
                value={form.roomNo || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="pax"
                value={form.pax || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="tariff"
                value={form.tariff || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="plan"
                value={form.plan || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="advanceAmount"
                value={form.advanceAmount || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="receiptNo"
                value={form.receiptNo || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="billNo"
                value={form.billNo || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>

            <td>
              <input
                name="fom"
                value={form.fom || ""}
                onChange={onChange}
                readOnly={readOnly}
              />
            </td>
          </tr>
        </tbody>
      </table>
      {!readOnly && (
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
      )}
    </div>
  );
}
