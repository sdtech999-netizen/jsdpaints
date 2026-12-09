"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { trackingEnabled } from "@/lib/analytics/config";
import { CONSENT_EVENT, readConsent, type ConsentState } from "@/lib/analytics/consent";
import { captureAttribution } from "@/lib/analytics/attribution";
import { loadTracking } from "@/lib/analytics/loader";
import { trackEvent } from "@/lib/analytics/track";

/**
 * Invisible client component mounted once in the root layout.
 *  - loads tracking scripts only after consent
 *  - sends one PageView per route change
 *  - captures UTM attribution for enquiry forms
 *  - records Contact (phone/email) and WhatsAppClick events from link clicks
 */
export function AnalyticsProvider() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const lastViewedPath = useRef<string | null>(null);

  // Read stored consent after hydration and follow changes made by the banner.
  useEffect(() => {
    setConsent(readConsent());
    const onChange = (event: Event) => {
      setConsent((event as CustomEvent<ConsentState>).detail ?? readConsent());
      // A new choice may enable tracking for the current page, so allow a PageView.
      lastViewedPath.current = null;
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  // Load scripts and send PageView once per path, after consent is known.
  useEffect(() => {
    captureAttribution();
    if (!consent) return;
    loadTracking(consent);
    if (lastViewedPath.current !== pathname) {
      lastViewedPath.current = pathname;
      trackEvent("PageView", {
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [consent, pathname]);

  // Delegated click tracking: one listener covers every phone and WhatsApp link.
  useEffect(() => {
    if (!trackingEnabled) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) {
        trackEvent("Contact", { method: "phone", location: window.location.pathname });
      } else if (href.startsWith("mailto:")) {
        trackEvent("Contact", { method: "email", location: window.location.pathname });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(anchor.href)) {
        trackEvent("WhatsAppClick", { location: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
