/**
 * Campaign attribution. UTM and click-ID parameters from the first landing in
 * a browser session are kept in sessionStorage. A later landing that carries
 * new campaign parameters replaces the campaign fields, so the most recent
 * campaign is credited. The first landing page and referrer are always kept.
 *
 * sessionStorage is cleared when the tab closes. Nothing here identifies the
 * person; it only describes where the visit came from.
 */
import type { Attribution } from "@/lib/leads/schema";

const STORAGE_KEY = "jsd_attr_v1";
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"] as const;

function readStored(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const stored = readStored();
  const next: Attribution = { ...stored };

  const hasCampaign = CAMPAIGN_KEYS.some((key) => params.has(key));
  if (hasCampaign) {
    for (const key of CAMPAIGN_KEYS) {
      delete next[key];
      const value = params.get(key);
      if (value) next[key] = value.slice(0, 160);
    }
  }
  if (!stored.landingPage) {
    next.landingPage = `${window.location.pathname}${window.location.search}`.slice(0, 300);
  }
  if (!stored.referrer && document.referrer) {
    try {
      const referrerHost = new URL(document.referrer).host;
      // Only record external referrers, not internal navigation.
      if (referrerHost !== window.location.host) next.referrer = document.referrer.slice(0, 300);
    } catch {
      // Ignore malformed referrers.
    }
  }
  next.pagePath = window.location.pathname.slice(0, 300);

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable: attribution simply will not be attached.
  }
}

function readCookie(name: string): string {
  try {
    const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]).slice(0, 200) : "";
  } catch {
    return "";
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const stored = readStored();
  const fbp = readCookie("_fbp");
  const fbc = readCookie("_fbc");
  return {
    ...stored,
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
    pagePath: window.location.pathname.slice(0, 300),
  };
}
