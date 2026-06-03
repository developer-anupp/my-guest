import { memo } from "react";

import SignatureCanvas from "react-signature-canvas";

function SignatureSection({ sigRef, onClearSignature }) {
  return (
    <div className="signatureRow">
      <div className="guestSignature">
        Guest's Signature :
        <SignatureCanvas
          ref={sigRef}
          canvasProps={{
            className: "signatureCanvas",
          }}
        />
        <button
          type="button"
          className="clearSignatureBtn"
          onClick={onClearSignature}
        >
          Clear Signature
        </button>
      </div>

      <div className="guestSignature">
        F.O.M. Signature :
        <SignatureCanvas
          canvasProps={{
            className: "signatureCanvas",
          }}
        />
      </div>
    </div>
  );
}

export default memo(SignatureSection);
