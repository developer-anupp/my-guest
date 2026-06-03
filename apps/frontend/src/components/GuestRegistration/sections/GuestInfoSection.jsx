import Input from "@components/common/Input/Input";

export default function GuestInfoSection({ form, onChange }) {
  return (
    <>
      <tr>
        <td>NAME :</td>

        <td colSpan="5">
          <Input name="name" value={form.name} onChange={onChange} />
        </td>
      </tr>

      <tr>
        <td>MOBILE :</td>

        <td>
          <Input name="mobile" value={form.mobile} onChange={onChange} />
        </td>

        <td>E-MAIL :</td>

        <td colSpan="3">
          <Input name="email" value={form.email} onChange={onChange} />
        </td>
      </tr>

      <tr>
        <td>COMPANY :</td>

        <td>
          <Input name="company" value={form.company} onChange={onChange} />
        </td>

        <td>DESIGNATION :</td>

        <td>
          <Input
            name="designation"
            value={form.designation}
            onChange={onChange}
          />
        </td>

        <td>NATIONALITY :</td>

        <td>
          <Input
            name="nationality"
            value={form.nationality}
            onChange={onChange}
          />
        </td>
      </tr>

      <tr>
        <td>ADDRESS :</td>

        <td colSpan="5">
          <Input name="address" value={form.address} onChange={onChange} />
        </td>
      </tr>

      <tr>
        <td>ARRIVING FROM :</td>

        <td>
          <Input
            name="arrivingFrom"
            value={form.arrivingFrom}
            onChange={onChange}
          />
        </td>

        <td>DATE :</td>

        <td>
          <Input name="date" value={form.date} onChange={onChange} />
        </td>

        <td>TIME :</td>

        <td>
          <Input name="time" value={form.time} onChange={onChange} />
        </td>
      </tr>

      <tr>
        <td>PURPOSE :</td>

        <td>
          <Input name="purpose" value={form.purpose} onChange={onChange} />
        </td>

        <td>DEPARTURE DATE :</td>

        <td>
          <Input
            name="departureDate"
            value={form.departureDate}
            onChange={onChange}
          />
        </td>

        <td>PROCEEDING TO :</td>

        <td>
          <Input
            name="proceedingTo"
            value={form.proceedingTo}
            onChange={onChange}
          />
        </td>
      </tr>

      <tr className="paymentHeader">
        <td colSpan="3">MODE OF PAYMENT</td>

        <td colSpan="3">BOOKED BY :</td>
      </tr>

      <tr>
        <td>CASH</td>

        <td>CREDIT / DEBIT CARD</td>

        <td></td>

        <td>PAYMENT DETAILS :</td>

        <td colSpan={2}>
          <Input
            name="paymentDetails"
            value={form.paymentDetails}
            onChange={onChange}
          />
        </td>
      </tr>
    </>
  );
}
