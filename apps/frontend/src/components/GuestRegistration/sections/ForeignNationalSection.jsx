import Input from "@components/common/Input/Input";

export default function ForeignNationalSection({ form, onChange, readOnly }) {
  return (
    <>
      <div className="foreignHeader">FOR FOREIGN NATIONALS ONLY</div>

      <div className="foreignGrid">
        <div className="passport">
          <h4>PASSPORT DETAILS</h4>

          <label>
            NUMBER
            <Input
              name="passportNumber"
              value={form.passportNumber}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            PLACE OF ISSUE
            <Input
              name="passportPlace"
              value={form.passportPlace}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF ISSUE
            <Input
              name="passportIssue"
              value={form.passportIssue}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF EXPIRY
            <Input
              name="passportExpiry"
              value={form.passportExpiry}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF ARRIVAL IN INDIA
            <Input
              name="arrivalIndia"
              value={form.arrivalIndia}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DURATION OF STAY
            <Input
              name="duration"
              value={form.duration}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <div className="yesNo">
            <div className="yesNoLabel">EMPLOYED IN INDIA :</div>

            <label className="radioOption">
              <input
                type="radio"
                name="employedInIndia"
                value="YES"
                checked={form.employedInIndia === "YES"}
                onChange={onChange}
              />
              YES
            </label>

            <label className="radioOption">
              <input
                type="radio"
                name="employedInIndia"
                value="NO"
                checked={!form.employedInIndia || form.employedInIndia === "NO"}
                onChange={onChange}
              />
              NO
            </label>
          </div>
        </div>

        <div className="visa">
          <h4>VISA DETAILS</h4>

          <label>
            VISA NUMBER
            <Input
              name="visaNumber"
              value={form.visaNumber}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            PLACE OF ISSUE
            <Input
              name="visaPlace"
              value={form.visaPlace}
              onChange={onChange}
              readOnly={readOnly}
            />
            COUNTRY :
            <Input
              name="visaCountry"
              value={form.visaCountry}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            ISSUING AUTHORITY
            <Input
              name="issuingAuthority"
              value={form.issuingAuthority}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF ISSUE
            <Input
              name="visaIssue"
              value={form.visaIssue}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF EXPIRY
            <Input
              name="visaExpiry"
              value={form.visaExpiry}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <h4>CERTIFICATE OF REGISTRATION</h4>

          <label>
            NUMBER
            <Input
              name="certificateNumber"
              value={form.certificateNumber}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            PLACE OF ISSUE
            <Input
              name="certificatePlace"
              value={form.certificatePlace}
              onChange={onChange}
              readOnly={readOnly}
            />
            COUNTRY :
            <Input
              name="certificateCountry"
              value={form.certificateCountry}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF ISSUE
            <Input
              name="certificateIssue"
              value={form.certificateIssue}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            DATE OF EXPIRY
            <Input
              name="certificateExpiry"
              value={form.certificateExpiry}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>

          <label>
            ADDRESS IN INDIA
            <Input
              name="indiaAddress"
              value={form.indiaAddress}
              onChange={onChange}
              readOnly={readOnly}
            />
          </label>
        </div>
      </div>
    </>
  );
}
