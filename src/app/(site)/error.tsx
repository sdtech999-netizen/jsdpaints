"use client";

import { useEffect } from "react";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log without exposing secrets; the digest correlates with server logs.
    console.error("[site] render error", error.name, error.digest ?? "no-digest");
  }, [error]);

  return (
    <section className="section bg-white">
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Temporary issue</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">This page is temporarily unavailable</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          We&apos;re having trouble loading this content right now. Please try again in a moment.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-11 items-center rounded-full bg-brand-600 px-6 text-sm font-semibold text-white"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex h-11 items-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink"
          >
            Go to homepage
          </a>
        </div>
        {error.digest ? <p className="mt-4 text-[11px] text-ink-muted">Reference: {error.digest}</p> : null}
      </div>
    </section>
  );
}
