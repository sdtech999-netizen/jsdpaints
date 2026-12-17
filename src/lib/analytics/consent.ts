/**
 * Consent storage. Two categories:
 *   analytics: Google Tag Manager / Google Analytics 4
 *   marketing: Meta Pixel and Google Ads conversions
 *
 * Nothing is loaded and no event is sent until the visitor makes a choice.
 * Essential functionality (enquiry forms, WhatsApp and phone links) works
 * without consent.
 */

export interface ConsentState {
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "jsd_consent_v1";
export const CONSENT_VERSION = STORAGE_KEY;
export const CONSENT_EVENT = "jsd:consent-change";

export function readConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.marketing !== "boolean") return null;
    return { analytics: parsed.analytics, marketing: parsed.marketing, updatedAt: String(parsed.updatedAt ?? "") };
  } catch {
    return null;
  }
}

export function writeConsent(choice: { analytics: boolean; marketing: boolean }): ConsentState {
  const state: ConsentState = { ...choice, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be blocked (private mode). The choice then lasts for this page view only.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }));
  return state;
}
