import type { Metadata } from "next";
import Link from "next/link";
import { CiLocationOn, CiMail, CiPhone } from "react-icons/ci";
import { GoArrowLeft, GoArrowUpRight } from "react-icons/go";
import ContactCard from "../home/components/ContactCard";
import HeadinsAndSubheadings from "../home/components/Headings";
import ImageComponent from "../home/components/Image";
import { systemDevCardData } from "../home/data/SysDevData";
import { webDevCardData } from "../home/data/WebDevData";
import DownloadPdfButton from "../home/components/DownloadPdfButton";
import { cvData } from "./data/cvData";
/** CVPage component representing the Curriculum Vitae (CV) page of the portfolio website.
 *
 * @returns {JSX.Element} The rendered CVPage component.
 */
export const metadata: Metadata = {
  title: "CV & Resume",
  description:
    "Curriculum Vitae of Ervin Pepic — Full-Stack Web, Mobile & Systems Software Engineer.",
};

export default function CVPage() {
  const skillCategories = [
    {
      title: webDevCardData.title,
      groups: webDevCardData.programmingLang,
    },
    {
      title: webDevCardData.subtitles.second,
      groups: webDevCardData.otherSkills,
    },
    {
      title: systemDevCardData.title,
      groups: systemDevCardData.programmingLang,
    },
    {
      title: systemDevCardData.subtitles.second,
      groups: systemDevCardData.otherSkills,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gh-bg px-6 py-16 print:min-h-0 print:bg-white print:p-0">
      <div className="mx-auto w-full max-w-5xl print:max-w-none">
        {/* Hero Section (Matches Homepage Exactly) */}
        <section className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center print:flex-row print:items-center print:border-b print:border-slate-200 print:pb-4">
          <div className="flex items-center gap-6">
            <div className="print:hidden">
              <ImageComponent />
            </div>
            <HeadinsAndSubheadings />
          </div>

          {/* Screen Action Buttons */}
          {/* Screen Action Buttons */}
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:shrink-0 sm:flex-nowrap print:hidden">
            <DownloadPdfButton
              documentType="cv"
              label="Download PDF"
              fileName="Ervin-Pepic-CV.pdf"
            />
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm"
            >
              <GoArrowLeft className="text-sm text-gh-muted" />
              <span>Portfolio</span>
            </Link>
          </div>

          {/* Print-Only Contact Block */}
          <div className="hidden text-right text-xs text-slate-600 print:block">
            <p className="font-medium text-slate-900">{cvData.email}</p>
            <p>{cvData.phone}</p>
            <p>{cvData.location}</p>
            <p>
              {cvData.website} · {cvData.github}
            </p>
          </div>
        </section>

        {/* Quick Contact Metadata Strip (Screen) */}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-gh-border bg-gh-surface px-5 py-3 text-xs text-gh-muted sm:text-sm print:hidden">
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

        {/* About Card */}
        <section className="mt-6 rounded-2xl border border-gh-border bg-gh-surface p-5 sm:p-6 print:mt-4 print:rounded-none print:border-0 print:bg-transparent print:p-0">
          <h2 className="text-base font-semibold text-gh-text print:text-sm print:uppercase print:tracking-wider print:text-slate-900">
            About
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gh-muted print:mt-1 print:text-xs print:text-slate-700">
            {cvData.about}
          </p>
        </section>

        {/* Main CV Bento Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3 print:mt-5 print:grid-cols-1 print:gap-5">
          {/* Left Column (2/3): Work Experience */}
          <section className="rounded-2xl border border-gh-border bg-gh-surface p-5 sm:p-6 lg:col-span-2 print:rounded-none print:border-0 print:bg-transparent print:p-0">
            <div>
              <h2 className="text-base font-semibold text-gh-text print:text-sm print:uppercase print:tracking-wider print:text-slate-900">
                Work Experience
              </h2>
              <p className="mt-0.5 text-sm text-gh-muted print:hidden">
                Full-stack, backend & systems engineering roles
              </p>
            </div>

            <div className="mt-6 space-y-6 border-l border-gh-border pl-4 sm:pl-5 print:mt-3 print:space-y-4 print:border-slate-300">
              {cvData.experience.map((job, idx) => (
                <article key={idx} className="relative break-inside-avoid">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-5.25 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-gh-surface sm:-left-6.25 print:border-white ${
                      job.period.includes("Present")
                        ? "bg-emerald-400 print:bg-emerald-600"
                        : "bg-gh-muted print:bg-slate-400"
                    }`}
                  />

                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="text-sm font-semibold text-gh-text sm:text-base print:text-sm print:text-slate-900">
                        {job.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-gh-muted sm:text-sm print:text-xs print:text-slate-600">
                        <span className="font-medium text-gh-text/90 print:text-slate-800">
                          {job.company}
                        </span>
                        {job.projectUrl && (
                          <>
                            <span>·</span>
                            <a
                              href={job.projectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 text-emerald-400 hover:underline print:text-slate-700"
                            >
                              {job.projectLabel}
                              <GoArrowUpRight className="text-xs print:hidden" />
                            </a>
                          </>
                        )}
                        <span>·</span>
                        <span>{job.location}</span>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-md border border-gh-border bg-gh-bg px-2 py-0.5 text-xs font-medium text-gh-muted print:border-0 print:bg-transparent print:p-0 print:text-slate-600">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-gh-muted sm:text-sm print:mt-1.5 print:space-y-1 print:text-xs print:text-slate-700">
                    {job.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5 print:mt-1.5">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-full border border-gh-border bg-gh-bg px-2 py-0.5 text-[11px] font-medium text-gh-text/90 print:border-slate-300 print:bg-slate-100 print:text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
          {/* Right Column (1/3): Skills, Education, Languages */}
          <div className="flex flex-col gap-4 print:gap-4">
            {/* Technical Skills (Synced with Homepage Data) */}
            <section className="break-inside-avoid rounded-2xl border border-gh-border bg-gh-surface p-5 sm:p-6 print:rounded-none print:border-0 print:border-t print:border-slate-200 print:bg-transparent print:p-0 print:pt-3">
              <h2 className="text-base font-semibold text-gh-text print:text-sm print:uppercase print:tracking-wider print:text-slate-900">
                Technical Skills
              </h2>
              <p className="mt-0.5 text-sm text-gh-muted print:hidden">
                Languages, frameworks & tools
              </p>

              <div className="mt-4 space-y-4 print:mt-2 print:grid print:grid-cols-2 print:gap-3 print:space-y-0">
                {skillCategories.map((cat) => (
                  <div key={cat.title}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gh-muted print:text-slate-700">
                      {cat.title}
                    </h3>
                    <div className="mt-2 space-y-1.5">
                      {cat.groups.map((group) => (
                        <div
                          key={group.name}
                          className="flex flex-wrap items-center gap-1"
                        >
                          <span className="inline-flex items-center whitespace-nowrap rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 print:border-slate-300 print:bg-slate-100 print:text-slate-800">
                            {group.name}
                          </span>
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center whitespace-nowrap rounded-full border border-gh-border bg-gh-bg px-2 py-0.5 text-xs font-medium text-gh-text print:border-slate-300 print:bg-white print:text-slate-700"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="break-inside-avoid rounded-2xl border border-gh-border bg-gh-surface p-5 sm:p-6 print:rounded-none print:border-0 print:border-t print:border-slate-200 print:bg-transparent print:p-0 print:pt-3">
              <h2 className="text-base font-semibold text-gh-text print:text-sm print:uppercase print:tracking-wider print:text-slate-900">
                Education
              </h2>
              <div className="mt-4 space-y-4 print:mt-2 print:space-y-2">
                {cvData.education.map((edu, idx) => (
                  <div key={idx}>
                    <h3 className="text-sm font-semibold text-gh-text print:text-xs print:text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-gh-muted print:text-slate-700">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-400 print:text-slate-500">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Languages & Core Strengths */}
            <section className="break-inside-avoid rounded-2xl border border-gh-border bg-gh-surface p-5 sm:p-6 print:rounded-none print:border-0 print:border-t print:border-slate-200 print:bg-transparent print:p-0 print:pt-3">
              <h2 className="text-base font-semibold text-gh-text print:text-sm print:uppercase print:tracking-wider print:text-slate-900">
                Languages
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm print:mt-1.5 print:text-xs">
                {cvData.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between text-gh-text print:text-slate-800"
                  >
                    <span>{lang.name}</span>
                    <span className="text-gh-muted print:text-slate-600">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-5 border-t border-gh-border/70 pt-4 text-base font-semibold text-gh-text print:mt-3 print:border-slate-200 print:pt-3 print:text-sm print:uppercase print:tracking-wider print:text-slate-900">
                Core Strengths
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-1.5 print:mt-1.5">
                {cvData.coreCompetencies.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full border border-gh-border bg-gh-bg px-2.5 py-0.5 text-xs font-medium text-gh-text print:border-slate-300 print:bg-slate-100 print:text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Footer (Hidden when printing PDF) */}
        <footer className="mt-6 border-t border-gh-border pt-3 md:mt-12 print:hidden">
          <ContactCard variant="footer" />
        </footer>
      </div>
    </div>
  );
}
