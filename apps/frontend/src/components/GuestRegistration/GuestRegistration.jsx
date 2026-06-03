import { useGuest } from "@src/context/GuestContext";
import { useEffect, useRef, useState } from "react";
import "./GuestRegistration.css";
import ForeignNationalSection from "./sections/ForeignNationalSection";
import GuestInfoSection from "./sections/GuestInfoSection";
import SignatureSection from "./sections/SignatureSection";
import TermsSection from "./sections/TermsSection";

const sampleData = {
  name: "",
  mobile: "",
  email: "",
  company: "",
  designation: "",
  nationality: "",
  address: "",

  arrivingFrom: "",
  date: "",
  time: "",

  purpose: "",
  departureDate: "",
  proceedingTo: "",

  bookedBy: "",
  paymentDetails: "",

  passportNumber: "",
  passportPlace: "",
  passportIssue: "",
  passportExpiry: "",
  arrivalIndia: "",
  duration: "",

  visaNumber: "",
  visaPlace: "",
  visaCountry: "",
  issuingAuthority: "",
  visaIssue: "",
  visaExpiry: "",

  certificateNumber: "",
  certificatePlace: "",
  certificateCountry: "",
  certificateIssue: "",
  certificateExpiry: "",
  indiaAddress: "",

  employedInIndia: "NO",
};

export default function GuestRegistration() {
  const { guestSession } = useGuest();

  const extractedData = guestSession?.extractedData || {};

  const [form, setForm] = useState(sampleData);

  const sigRef = useRef(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,

      name:
        [extractedData.name, extractedData.surname].filter(Boolean).join(" ") ||
        prev.name,

      nationality: extractedData.nationality || prev.nationality,

      passportNumber: extractedData.passportNumber || prev.passportNumber,

      address: extractedData.address || prev.address,

      mobile: extractedData.phone || prev.mobile,
    }));
  }, [extractedData]);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,

      [name]: value,
    }));
  };

  const handleClearSignature = () => {
    sigRef.current?.clear();

    setForm((prev) => ({
      ...prev,
      signature: "",
    }));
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

      <SignatureSection
        sigRef={sigRef}
        onClearSignature={handleClearSignature}
      />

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

      <div className="turnOver">Please Turn Over</div>
    </div>
  );
}
