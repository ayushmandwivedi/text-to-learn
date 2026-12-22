import { useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export default function LessonPDFExporter({ targetRef, filename = "lesson.pdf" }) {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");

  async function downloadPdf() {
    if (!targetRef.current) return;
    setIsExporting(true);
    setError("");
    try {
      const canvas = await html2canvas(targetRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        scrollX: 0,
        scrollY: -window.scrollY
      });
      const image = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imageHeight = (canvas.height * pageWidth) / canvas.width;
      let heightLeft = imageHeight;
      let position = 0;

      pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = heightLeft - imageHeight;
        pdf.addPage();
        pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(filename);
    } catch (exportError) {
      setError(exportError.message || "PDF export failed");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="pdf-exporter">
      <button type="button" onClick={downloadPdf} disabled={isExporting}>
        {isExporting ? "Creating PDF..." : "Download lesson PDF"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
