"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { trackingEnabled } from "@/lib/analytics/config";
import { CONSENT_EVENT, readConsent, writeConsent } from "@/lib/analytics/consent";

/**
 * Cookie choice banner. Shown only when at least one tracking ID is configured
 * and the visitor has not yet chosen. "Essential only" keeps analytics and
 * advertising off. Enquiry forms and contact links always work.
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!trackingEnabled) return;
    const sync = () => setVisible(readConsent() === null);
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-[4.75rem] z-[60] mx-auto max-w-2xl rounded-2xl border border-line bg-white p-4 shadow-card sm:bottom-5 sm:left-5 sm:right-auto sm:mx-0 sm:max-w-md"
    >
      <p className="text-xs leading-relaxed text-ink-soft">
        We use cookies to measure visits and, if you agree, to show relevant advertising. Your enquiry
        forms and contact links work either way. See our{" "}
        <Link href="/privacy-policy" className="font-semibold text-brand-700 underline">
          privacy notice
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => {
            writeConsent({ analytics: true, marketing: true });
            setVisible(false);
          }}
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-brand-600 px-4 text-xs font-semibold text-white hover:bg-brand-700"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => {
            writeConsent({ analytics: false, marketing: false });
            setVisible(false);
          }}
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-line bg-white px-4 text-xs font-semibold text-ink hover:bg-mist"
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
