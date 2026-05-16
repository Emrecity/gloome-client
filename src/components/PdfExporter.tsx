// PdfExporter.tsx
import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface PdfExporterProps {
  targetRef: React.RefObject<HTMLDivElement | null>;
  fileName?: string;
}

const PdfExporter: React.FC<PdfExporterProps> = ({
  targetRef,
  fileName = "document.pdf",
}) => {
  const handleExport = async () => {
    if (!targetRef.current) return;

    const canvas = await html2canvas(targetRef.current, { useCORS: true });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(fileName);
  };

  return (
    <button
      onClick={handleExport}
      className="bg-red-600 text-white px-4 py-2 rounded"
    >
      Export PDF
    </button>
  );
};

export default PdfExporter;
