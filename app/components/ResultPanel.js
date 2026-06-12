"use client";

import { Download, FileText } from "lucide-react";
import { useRef, useState } from "react";
import MarkdownResult from "./MarkdownResult";

export default function ResultPanel({ content, topic }) {
  const resultRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);

  async function downloadPdf() {
    if (!resultRef.current || isDownloading) {
      return;
    }

    setIsDownloading(true);

    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf")
      ]);

      const canvas = await html2canvas(resultRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
        useCORS: true,
        windowWidth: resultRef.current.scrollWidth
      });

      const imageData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 12;
      const imageWidth = pageWidth - margin * 2;
      const imageHeight = (canvas.height * imageWidth) / canvas.width;
      let heightLeft = imageHeight;
      let position = margin;

      pdf.addImage(imageData, "PNG", margin, position, imageWidth, imageHeight);
      heightLeft -= pageHeight - margin * 2;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight + margin;
        pdf.addPage();
        pdf.addImage(imageData, "PNG", margin, position, imageWidth, imageHeight);
        heightLeft -= pageHeight - margin * 2;
      }

      pdf.save("study-notes.pdf");
    } catch (error) {
      window.alert("Sorry, the PDF could not be created. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  }

  if (!content) {
    return null;
  }

  return (
    <section className="mx-auto mt-10 max-w-5xl" aria-live="polite">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-blue-100 text-blue-700">
            <FileText aria-hidden="true" size={22} />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-slate-950">Generated Study Notes</h2>
            <p className="text-sm text-slate-500">{topic}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={downloadPdf}
          disabled={isDownloading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          <Download aria-hidden="true" size={18} />
          {isDownloading ? "Preparing PDF..." : "Download PDF"}
        </button>
      </div>
      <div
        ref={resultRef}
        className="rounded-lg border border-blue-100 bg-white p-5 shadow-soft sm:p-8"
      >
        <MarkdownResult content={content} />
      </div>
    </section>
  );
}
