import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";

import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

export default function PdfPreview({ base64Data, className }) {
  const [numPages, setNumPages] = useState(0);

  return (
    <Document
      file={base64Data}
      onLoadSuccess={(pdf) => {
        setNumPages(pdf.numPages);
      }}
      onLoadError={(error) => {
        console.error("PDF load error", error);
      }}
    >
      <Page pageNumber={1} height={140} />
    </Document>
  );
}
