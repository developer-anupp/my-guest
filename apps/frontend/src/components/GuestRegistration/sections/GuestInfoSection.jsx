import Input from "@components/common/Input/Input";

export default function GuestInfoSection({ form, onChange, readOnly }) {
  return (
    <>
      <tr>
        <td>NAME :</td>

        <td colSpan="5">
          <Input
            name="name"
            value={form.name}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>

      <tr>
        <td>MOBILE :</td>

        <td>
          <Input
            name="mobile"
            value={form.mobile}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>E-MAIL :</td>

        <td colSpan="3">
          <Input
            name="email"
            value={form.email}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>

      <tr>
        <td>COMPANY :</td>

        <td>
          <Input
            name="company"
            value={form.company}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>DESIGNATION :</td>

        <td>
          <Input
            name="designation"
            value={form.designation}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>GST :</td>

        <td>
          <Input
            name="gst"
            value={form.gst}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>

      <tr>
        <td>NATIONALITY :</td>
        <td>
          <Input
            name="nationality"
            value={form.nationality}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
        <td>ADDRESS :</td>

        <td colSpan="3">
          <Input
            name="address"
            value={form.address}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>

      <tr>
        <td>ARRIVING FROM :</td>

        <td>
          <Input
            name="arrivingFrom"
            value={form.arrivingFrom}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>DATE :</td>

        <td>
          <Input
            name="date"
            type="date"
            value={form.date}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>TIME :</td>

        <td>
          <Input
            name="time"
            type="time"
            value={form.time}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>

      <tr>
        <td>PURPOSE :</td>

        <td>
          <Input
            name="purpose"
            value={form.purpose}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>DEPARTURE DATE :</td>

        <td>
          <Input
            name="departureDate"
            type="date"
            value={form.departureDate}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>

        <td>PROCEEDING TO :</td>

        <td>
          <Input
            name="proceedingTo"
            value={form.proceedingTo}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>

      <tr className="paymentHeader">
        <td colSpan="3">MODE OF PAYMENT</td>

        <td colSpan="3">BOOKED BY :</td>
      </tr>

      <tr>
        <td className="paymentMode">
          <label className="radioOption">
            <input
              type="radio"
              name="paymentMode"
              value="CASH"
              checked={form.paymentMode === "CASH"}
              onChange={onChange}
            />
            CASH
          </label>
        </td>

        <td className="paymentMode">
          <label className="radioOption">
            <input
              type="radio"
              name="paymentMode"
              value="CARD"
              checked={form.paymentMode === "CARD"}
              onChange={onChange}
            />
            CREDIT / DEBIT CARD
          </label>
        </td>

        <td className="paymentMode">
          <label className="radioOption">
            <input
              type="radio"
              name="paymentMode"
              value="OTHER"
              checked={form.paymentMode === "OTHER"}
              onChange={onChange}
            />
            OTHER
          </label>
        </td>

        <td>PAYMENT DETAILS :</td>

        <td colSpan={2}>
          <Input
            name="paymentDetails"
            value={form.paymentDetails}
            onChange={onChange}
            readOnly={readOnly}
          />
        </td>
      </tr>
    </>
  );
}
