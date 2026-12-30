import Link from "next/link";
import { PiCertificateThin } from "react-icons/pi";
import { GoArrowUpRight } from "react-icons/go";
import { Contact } from "../../types";

/** ContactCardBaseLayout component representing a card layout for contact information and links.
 *
 * @param {ContactCardProps} props - The props for the ContactCardBaseLayout component.
 * @returns {JSX.Element} The rendered ContactCardBaseLayout component.
 */
const getDocumentLabel = (url: string, index: number) => {
  const lower = url.toLowerCase();
  if (lower.includes("cv")) return "View CV";
  if (lower.includes("cl") || lower.includes("cover")) return "Cover Letter";
  if (lower.includes("ref")) return "References";
  return `Document ${index + 1}`;
};
/** ContactCardBaseLayout component representing a card layout for contact information and links.
 *
 * @param {ContactCardProps} props - The props for the ContactCardBaseLayout component.
 * @returns {JSX.Element} The rendered ContactCardBaseLayout component.
 */
const getSocialLabel = (url: string, index: number) => {
  const lower = url.toLowerCase();
  if (lower.includes("mailto:") || lower.includes("mail")) return "Email";
  if (lower.includes("github")) return "GitHub";
  if (lower.includes("linkedin")) return "LinkedIn";
  return `Link ${index + 1}`;
};

/** ContactCardProps type representing the props for the ContactCardBaseLayout component.
 *
 * @typedef {Object} ContactCardProps
 * @property {Contact["title"]} title - The title of the contact card.
 * @property {string} subtitleFirst - The first subtitle of the contact card.
 * @property {string} subtitleSecond - The second subtitle of the contact card.
 * @property {Contact["description"]} description - The description of the contact card.
 * @property {Contact["links"]} cvLinks - The links for CV, cover letter, and references.
 * @property {Contact["links"]} contactLinks - The links for social networks and email.
 * @property {"hero" | "footer"} [variant] - The variant of the contact card layout (default: "footer").
 */ 
type ContactCardProps = {
  title: Contact["title"];
  subtitleFirst: string;
  subtitleSecond: string;
  description: Contact["description"];
  cvLinks: Contact["links"];
  contactLinks: Contact["links"];
  variant?: "hero" | "footer";
};

/** ContactCardBaseLayout component representing a card layout for contact information and links.
 *
 * @param {ContactCardProps} props - The props for the ContactCardBaseLayout component.
 * @returns {JSX.Element} The rendered ContactCardBaseLayout component.
 */
const ContactCardBaseLayout = ({
  description,
  cvLinks,
  contactLinks,
  variant = "footer",
}: ContactCardProps) => {
  // Top Hero Buttons: View CV, Cover Letter & Certificates
  if (variant === "hero") {
    return (
      <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:shrink-0 sm:flex-nowrap">
        {cvLinks.map((link, index) => {
          const isPrimary = index === 0;
          const isInternal = link.url.startsWith("/");
          const className = isPrimary
            ? "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gh-text/90 px-3.5 py-2 text-xs font-semibold text-gh-bg transition hover:bg-gh-text sm:text-sm"
            : "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm";

          const content = (
            <>
              <span
                className={`inline-flex items-center text-base ${
                  isPrimary ? "text-gh-bg" : "text-gh-muted"
                }`}
              >
                <link.Icon />
              </span>
              <span>{getDocumentLabel(link.url, index)}</span>
              {!isInternal && (
                <span
                  aria-hidden="true"
                  className={`text-xs ${
                    isPrimary ? "text-gh-bg/70" : "text-gh-muted"
                  }`}
                ></span>
              )}
            </>
          );

          return isInternal ? (
            <Link key={index} href={link.url} className={className}>
              {content}
            </Link>
          ) : (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {content}
            </a>
          );
        })}

        <Link
          href="/certificates"
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-text transition hover:border-gh-muted/50 hover:bg-gh-border/60 sm:text-sm"
        >
          <span className="inline-flex items-center text-base text-gh-muted">
            <PiCertificateThin />
          </span>
          <span>Certificates</span>
        </Link>
      </div>
    );
  }

  // Bottom Footer Bar: Description & Social Networks
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <p className="text-xs text-gh-muted sm:text-sm">{description}</p>
      <div className="flex flex-wrap items-center gap-2">
        {contactLinks.map((socLink, index) => (
          <a
            key={index}
            href={socLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gh-border bg-gh-surface px-3 py-1.5 text-xs font-medium text-gh-muted transition hover:border-gh-muted/50 hover:text-gh-text"
          >
            <span className="inline-flex items-center text-sm">
              <socLink.Icon />
            </span>
            <span>{getSocialLabel(socLink.url, index)}</span>
            <span aria-hidden="true" className="text-[10px] text-gh-muted/70">
              <GoArrowUpRight />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ContactCardBaseLayout;
