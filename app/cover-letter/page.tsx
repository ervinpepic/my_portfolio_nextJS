import type { Metadata } from "next";
import Link from "next/link";
import { CiLocationOn, CiMail, CiPhone } from "react-icons/ci";
import { GoArrowLeft } from "react-icons/go";
import { cvData } from "../cv/data/cvData";
import ContactCard from "../home/components/ContactCard";
import DownloadPdfButton from "../home/components/DownloadPdfButton";
import HeadinsAndSubheadings from "../home/components/Headings";
import ImageComponent from "../home/components/Image";
import { coverLetterData } from "./data/coverLetterData";

export const metadata: Metadata = {
  title: "Cover Letter",
  description: "Software Engineer achievements and certificates of Ervin Pepic.",
};

/** CoverLetterPage component representing the Cover Letter page of the portfolio website.
 *
 * @returns {JSX.Element} The rendered CoverLetterPage component.
 */
export default function CoverLetterPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-gh-bg px-6 py-16">
      <div className="mx-auto w-full max-w-5xl">
        {/* Hero Section (Matches Homepage Exactly) */}
        <section className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-6">
            <ImageComponent />
            <HeadinsAndSubheadings />
          </div>

          {/* Action Buttons */}

          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:shrink-0 sm:flex-nowrap">
            <DownloadPdfButton
              documentType="cover-letter"
              label="Download PDF"
              fileName="Ervin-Pepic-Cover-Letter.pdf"
            />
            <Link
              href="/cv"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm"
            >
              <span>View CV</span>
            </Link>
            <Link
              href="/references"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm"
            >
              <span>References</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm"
            >
              <GoArrowLeft className="text-sm text-gh-muted" />
              <span>Portfolio</span>
            </Link>
          </div>
        </section>

        {/* Contact Metadata Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-gh-border bg-gh-surface px-5 py-3 text-xs text-gh-muted sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <CiLocationOn className="text-base text-emerald-400" />
            {cvData.location}
          </span>
          <a
            href={`mailto:${cvData.email}`}
            className="inline-flex items-center gap-1.5 transition hover:text-gh-text"
          >
            <CiMail className="text-base text-emerald-400" />
            {cvData.email}
          </a>
          <a
            href={`tel:${cvData.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 transition hover:text-gh-text"
          >
            <CiPhone className="text-base text-emerald-400" />
            {cvData.phone}
          </a>
        </div>

        {/* Cover Letter Bento Card */}
        <article className="mt-6 rounded-2xl border border-gh-border bg-gh-surface p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-gh-border/70 pb-4">
            <h2 className="text-base font-semibold text-gh-text">
              Cover Letter
            </h2>
            <span className="text-xs text-gh-muted">
              {coverLetterData.date}
            </span>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-gh-muted sm:text-base">
            <p className="font-semibold text-gh-text">
              {coverLetterData.salutation}
            </p>

            {coverLetterData.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="pt-4">
              <p>{coverLetterData.signOff}</p>
              <p className="mt-1 font-semibold text-gh-text">
                {coverLetterData.signature}
              </p>
            </div>
          </div>
        </article>

        {/* Footer */}
        <footer className="mt-6 border-t border-gh-border pt-3 md:mt-12">
          <ContactCard variant="footer" />
        </footer>
      </div>
    </div>
  );
}
