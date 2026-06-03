import Input from "@components/common/Input/Input";

export default function PassportSection({
  form,

  onChange,
}) {
  const isForeignNational =
    form.nationality && form.nationality.toUpperCase() !== "INDIA";

  return (
    <>
      <div className="row">
        <Input
          label="Passport Number"
          name="passportNumber"
          value={form.passportNumber}
          onChange={onChange}
        />

        <Input
          label="Passport Place"
          name="passportPlace"
          value={form.passportPlace}
          onChange={onChange}
        />
      </div>

      <div className="row">
        <Input
          label="Passport Issue Date"
          name="passportIssue"
          value={form.passportIssue}
          onChange={onChange}
        />

        <Input
          label="Passport Expiry"
          name="passportExpiry"
          value={form.passportExpiry}
          onChange={onChange}
        />
      </div>

      {isForeignNational && (
        <>
          <div className="row">
            <Input
              label="Visa Number"
              name="visaNumber"
              value={form.visaNumber}
              onChange={onChange}
            />

            <Input
              label="Visa Place"
              name="visaPlace"
              value={form.visaPlace}
              onChange={onChange}
            />
          </div>

          <div className="row">
            <Input
              label="Visa Issue Date"
              name="visaIssue"
              value={form.visaIssue}
              onChange={onChange}
            />

            <Input
              label="Visa Expiry"
              name="visaExpiry"
              value={form.visaExpiry}
              onChange={onChange}
            />
          </div>
        </>
      )}
    </>
  );
}
