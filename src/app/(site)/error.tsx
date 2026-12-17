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
    <section className="ed-hero ed-hero--cream flex min-h-[60vh] items-center">
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <span className="ed-eyebrow ed-eyebrow--coral text-coral">Temporary issue</span>
        <h1 className="ed-title mt-4 text-ink">This page is temporarily unavailable</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          We&apos;re having trouble loading this content right now. Please try again in a moment.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => reset()} className="ed-btn ed-btn--primary ed-btn--md">
            Try again
          </button>
          <a href="/" className="ed-btn ed-btn--secondary ed-btn--md">
            Go to homepage
          </a>
        </div>
        {error.digest ? <p className="mt-4 text-[11px] text-ink-muted">Reference: {error.digest}</p> : null}
      </div>
    </section>
  );
}
