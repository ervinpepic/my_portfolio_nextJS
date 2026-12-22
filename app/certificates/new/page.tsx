import { authOptions } from "@/app/auth/authOptions";
import { getServerSession } from "next-auth";
import { btnClassNames } from "../components/forms/styles/FormSyles";
import CreateForm from "../components/forms/CreateForm";
import Link from "next/link";

const page = async () => {
  const session = await getServerSession(authOptions);
  return (
    <div className="min-h-screen bg-gh-bg px-6 py-16">
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/certificates"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gh-border bg-gh-surface px-3.5 py-2 text-xs font-medium text-gh-muted transition hover:border-gh-muted/50 hover:bg-gh-border/60 hover:text-gh-text"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Certificates</span>
          </Link>

          {session && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-gh-muted">
                Logged in as {session.user?.name}
              </span>
              <Link
                className={btnClassNames.btnEnabled}
                href="/api/auth/signout"
              >
                Log out
              </Link>
            </div>
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-gh-border bg-gh-surface p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-gh-text">
            Create a new certificate
          </h1>
          <p className="mt-1 text-xs text-gh-muted sm:text-sm">
            Add a new credential or award to your portfolio showcase.
          </p>
          <CreateForm />
        </div>
      </div>
    </div>
  );
};

export default page;
