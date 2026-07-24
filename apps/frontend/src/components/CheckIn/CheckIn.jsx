import CaptureDocument from "@src/components/CaptureDocument/CaptureDocument";
import "./CheckIn.css";

export default function CheckIn({
  addDocument,
  removeDocument,
  documents,
  tiles,
  dashboardHint,
  instructionHint,
  title,
}) {
  return (
    <div className="dashboardPage">
      <div className="dashboardCard">
        <div className="welcome">
          <div className="mini">PHOENIX HOLIDAYS</div>

          <h1>{title}</h1>
          <p className="dashboardHint">{dashboardHint}</p>
        </div>

        <CaptureDocument
          tiles={tiles}
          instructionHint={instructionHint}
          documents={documents}
          addDocument={addDocument}
          removeDocument={removeDocument}
        />
      </div>
      <div className="footerText">AI POWERED GUEST EXPERIENCE PLATFORM</div>
    </div>
  );
}
