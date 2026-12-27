"use client";

import { useState } from "react";
import { PiDownloadSimpleThin } from "react-icons/pi";

export default function DownloadCVButton() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      const [{ pdf }, { default: CVPdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./CVPdfDocument"),
      ]);

      const blob = await pdf(<CVPdfDocument />).toBlob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "Ervin-Pepic-CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isGenerating}
      className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gh-text/90 px-3.5 py-2 text-xs font-semibold text-gh-bg transition hover:bg-gh-text disabled:cursor-wait disabled:opacity-70 sm:col-span-1 sm:text-sm"
    >
      <span className="inline-flex items-center text-base text-gh-bg">
        <PiDownloadSimpleThin />
      </span>
      <span>{isGenerating ? "Generating PDF..." : "Download CV"}</span>
    </button>
  );
}
