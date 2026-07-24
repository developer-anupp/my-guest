import { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import { getTodayDate } from "@src/utils/dateTimeUtils";
import { useGuest } from "@src/context/GuestContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@src/constants/routes";

import "./DeclarationForm.css";

const DeclarationForm = ({}) => {
  const signatureRef = useRef(null);
  const { guestSession, setWorkflow } = useGuest();
  const [form, setForm] = useState({});
  const { signature, name, mobile } = guestSession.guest;
  const navigate = useNavigate();
  const [signatureError, setSignatureError] = useState("");

  const signatureContainerRef = useRef(null);

  const clearSignature = () => {
    signatureRef.current?.clear();
    onSignatureChange("");
    setSignatureError("");
  };

  const saveSignature = () => {
    if (!signatureRef.current?.isEmpty()) {
      const signature = signatureRef.current
        .getTrimmedCanvas()
        .toDataURL("image/png");

      onSignatureChange(signature);
    }
  };

  useEffect(() => {
    console.log("Setting signature in canvas:", signature);
    if (signature && signatureRef.current) {
      signatureRef.current.fromDataURL(signature);
    }
  }, [signature]);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,

      [name]: value,
    }));
  };

  const handleNext = () => {
    if (signatureRef.current?.isEmpty()) {
      setSignatureError("Guest signature is required for check-in.");
      signatureContainerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }
    setSignatureError("");
    navigate(ROUTES.HOUSE_RULES);
  };
  return (
    <div className="declaration-page">
      <div className="sheet a4">
        <h2 className="title">TO WHOM SO EVER IT MAY CONCERN</h2>

        <h3 className="subtitle">DECLARATION</h3>

        <div className="declaration-content">
          <p>
            I/We do hereby declare that,{" "}
            <span className="highlight-warning">
              I/We do not carry any sort of contraband items, such as prohibited
              drugs etc.
            </span>
            , under the law of the land with me/us and we will not indulge in
            any such activities during our stay at Phoenix Holidays. If any such
            item(s) is/are found from my/our custody/baggage, I/We am/are
            willing to face all legal procedure/consequences arising out of it.
            I/We am/are hereby agree to abide by the law of the land in force
            from time to time.
          </p>

          <p className="management-text">
            The Management and Employees/Authorised Representatives/
            Guests/Visitors of PHOENIX HOLIDAYS, Balakrishna Menon Road,
            Edappally, Kochi-682024, are in no way responsible to any such act.
          </p>

          <div className="form-section">
            <div className="form-row">
              <label>Vehicle No.</label>
              <span>:</span>
              <input
                type="text"
                name="vehicleNo"
                value={form.vehicleNo || ""}
                onChange={onChange}
              />
            </div>

            <div className="form-row">
              <label>Primary Guest's Name</label>
              <span>:</span>
              <input
                type="text"
                name="primaryGuestName"
                value={name || ""}
                readOnly
              />
            </div>

            <div
              ref={signatureContainerRef}
              className={`form-row signature-row ${
                signatureError ? "signatureErrorFocus" : ""
              }`}
            >
              <label>Primary Guest's Signature</label>
              <span>:</span>

              <div className="signature-container">
                <SignatureCanvas
                  ref={signatureRef}
                  penColor="blue"
                  canvasProps={{
                    className: "signature-canvas",
                  }}
                />

                <div className="signature-actions">
                  <button
                    className="clearSignatureBtn"
                    type="button"
                    onClick={clearSignature}
                  >
                    Clear Signature
                  </button>
                </div>
                {signatureError && (
                  <div className="signatureErrorBanner">{signatureError}</div>
                )}
              </div>
            </div>

            <div className="form-row">
              <label>Primary Guest's Telephone / Mobile No.</label>
              <span>:</span>
              <input type="text" name="mobile" value={mobile || ""} readOnly />
            </div>

            <div className="form-row">
              <label>Guest's Room No.</label>
              <span>:</span>
              <input
                type="text"
                name="roomNo"
                value={form.roomNo || ""}
                onChange={onChange}
              />
            </div>

            <div className="form-row">
              <label>Date</label>
              <span>:</span>
              <input type="text" name="date" value={getTodayDate()} readOnly />
            </div>
          </div>
        </div>
      </div>
      <div className="actionFooter">
        {/* <button onClick={handleNext}>Next</button> */}
        <button
          type="button"
          className="nextBtn"
          onClick={handleNext}
          // disabled={loading}
        >
          Continue to House rules
        </button>
      </div>
    </div>
  );
};

export default DeclarationForm;
