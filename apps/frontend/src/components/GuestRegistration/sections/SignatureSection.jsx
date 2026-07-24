import { memo } from "react";

import SignatureCanvas from "react-signature-canvas";

function SignatureSection({
  signatureRefGuest,
  signatureRefFom,
  onClearGuestSignature = () => {},
  onClearFomSignature = () => {},
  readOnly,
}) {
  return (
    <div className="signatureRow">
      <div className="guestSignature">
        Guest's Signature :
        <SignatureCanvas
          ref={signatureRefGuest}
          penColor="blue"
          canvasProps={{
            className: "signatureCanvas",
          }}
          disabled={readOnly}
        />
        {!readOnly && (
          <button
            type="button"
            className="clearSignatureBtn"
            onClick={onClearGuestSignature}
          >
            Clear Signature
          </button>
        )}
      </div>

      <div className="guestSignature">
        F.O.M. Signature :
        <SignatureCanvas
          ref={signatureRefFom}
          penColor="blue"
          canvasProps={{
            className: "signatureCanvas",
          }}
          disabled={readOnly}
        />
        {!readOnly && (
          <button
            type="button"
            className="clearSignatureBtn"
            onClick={onClearFomSignature}
          >
            Clear Signature
          </button>
        )}
      </div>
    </div>
  );
}

export default memo(SignatureSection);
