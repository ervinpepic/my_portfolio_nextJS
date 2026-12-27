"use client";

import type { DocumentProps } from "@react-pdf/renderer";
import { useState, type ReactElement } from "react";
import { PiDownloadSimpleThin } from "react-icons/pi";

interface DownloadPdfButtonProps {
  documentType: "cv" | "cover-letter" | "references";
  label: string;
  fileName: string;
}

export default function DownloadPdfButton({
  documentType,
  label,
  fileName,
}: DownloadPdfButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      const { pdf } = await import("@react-pdf/renderer");

      let docElement: ReactElement<DocumentProps>;

      if (documentType === "cv") {
        const { default: CVPdfDocument } = await import(
          "../../cv/components/CVPdfDocument"
        );
        docElement = <CVPdfDocument />;
      } else if (documentType === "cover-letter") {
        const { default: CoverLetterPdfDocument } = await import(
          "../../cover-letter/components/CoverLetterPdfDocument"
        );
        docElement = <CoverLetterPdfDocument />;
      } else {
        const { default: ReferencesPdfDocument } = await import(
          "../../references/components/ReferencesPdfDocument"
        );
        docElement = <ReferencesPdfDocument />;
      }

      const blob = await pdf(docElement).toBlob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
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
      <span>{isGenerating ? "Generating PDF..." : label}</span>
    </button>
  );
}
