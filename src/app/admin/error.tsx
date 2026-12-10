"use client";

import { useEffect } from "react";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[admin] render error", error.name, error.digest ?? "no-digest");
  }, [error]);

  return (
    <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-700">Admin</p>
      <h1 className="mt-2 font-display text-2xl font-extrabold text-ink">Couldn&apos;t load the admin</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        This is usually a temporary database connection problem. Check that the MySQL database is reachable and that{" "}
        <code className="rounded bg-white px-1 py-0.5 text-[12px]">DATABASE_URL</code> is correct, then try again.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 inline-flex h-10 items-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white"
      >
        Try again
      </button>
      {error.digest ? <p className="mt-3 text-[11px] text-ink-muted">Reference: {error.digest}</p> : null}
    </div>
  );
}
