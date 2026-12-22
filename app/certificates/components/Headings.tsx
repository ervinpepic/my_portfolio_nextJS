import { authOptions } from "@/app/auth/authOptions";
import { getServerSession } from "next-auth";
import Link from "next/link";

const Headings = async () => {
  const session = await getServerSession(authOptions);
  return (
    <header className="mb-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-muted transition hover:border-gh-muted/50 hover:bg-gh-border/60 hover:text-gh-text"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Portfolio</span>
        </Link>

        {session && (
          <div className="inline-flex items-center gap-2 rounded-full border border-gh-border bg-gh-surface px-3 py-1 text-xs text-gh-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Logged in as {session.user?.name}</span>
          </div>
        )}
      </div>

      <div className="mt-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Credentials &amp; Milestones
        </div>
        <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-gh-text sm:text-4xl">
          Certificates &amp; Awards
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gh-muted sm:text-base">
          This page showcases my achievements in the field of programming
          through certificates and awards. Each recognition represents a
          milestone in my journey, reflecting my dedication to mastering various
          programming languages and skills.
        </p>
      </div>
    </header>
  );
};

export default Headings;
