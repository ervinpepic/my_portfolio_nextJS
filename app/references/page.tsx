import type { Metadata } from "next";
import Link from "next/link";
import { CiLocationOn, CiMail, CiPhone } from "react-icons/ci";
import { GoArrowLeft } from "react-icons/go";
import { referencesData } from "../cover-letter/data/coverLetterData";
import ContactCard from "../home/components/ContactCard";
import DownloadPdfButton from "../home/components/DownloadPdfButton";
import HeadinsAndSubheadings from "../home/components/Headings";
import ImageComponent from "../home/components/Image";

export const metadata: Metadata = {
  title: "References",
  description: "Professional References for Ervin Pepic — Software Engineer.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ReferencesPage() {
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
              documentType="references"
              label="Download PDF"
              fileName="Ervin-Pepic-References.pdf"
            />
            <Link
              href="/cv"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm"
            >
              <span>View CV</span>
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

        {/* Section Heading */}
        <div className="mt-8">
          <h2 className="text-base font-semibold text-gh-text">
            Professional References
          </h2>
          <p className="mt-0.5 text-sm text-gh-muted">
            Colleagues, academic leaders & clients available for verification
          </p>
        </div>

        {/* 2-Column Reference Bento Grid */}
        <section className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {referencesData.map((ref, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-gh-border bg-gh-surface p-5 transition duration-200 hover:border-gh-muted/50 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-gh-text">
                    {ref.name}
                  </h3>
                  <span className="inline-flex shrink-0 items-center rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400">
                    {ref.organization}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-gh-muted sm:text-sm">
                  {ref.title}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-gh-border/70 pt-3.5 text-xs text-gh-muted sm:text-sm">
                {ref.phone && (
                  <a
                    href={`tel:${ref.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 transition hover:text-gh-text"
                  >
                    <CiPhone className="shrink-0 text-base text-emerald-400" />
                    <span>{ref.phone}</span>
                  </a>
                )}
                <a
                  href={`mailto:${ref.email}`}
                  className="flex items-center gap-2 transition hover:text-gh-text"
                >
                  <CiMail className="shrink-0 text-base text-emerald-400" />
                  <span>{ref.email}</span>
                </a>
                <div className="flex items-center gap-2">
                  <CiLocationOn className="shrink-0 text-base text-emerald-400" />
                  <span>{ref.location}</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Footer */}
        <footer className="mt-6 border-t border-gh-border pt-3 md:mt-12">
          <ContactCard variant="footer" />
        </footer>
      </div>
    </div>
  );
}


