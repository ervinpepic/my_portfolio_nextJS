import Link from "next/link";

/** NotFound component representing the 404 error page.
 *
 * @returns {JSX.Element} The rendered NotFound component.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gh-bg px-6 text-gh-text">
      <div className="w-full max-w-md rounded-2xl border border-gh-border bg-gh-surface p-8 text-center shadow-xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Error 404
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gh-text">
          Page Not Found
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-gh-muted">
          Oops! The page you are looking for does not exist or has been moved.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gh-text px-5 py-2.5 text-sm font-semibold text-gh-bg transition hover:bg-gh-text/90"
          >
            <span aria-hidden="true">←</span>
            <span>Go Back Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
