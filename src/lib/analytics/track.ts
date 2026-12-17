/**
 * Single entry point for conversion and page events.
 *
 * Every event is sent to whichever integrations are loaded and allowed by consent:
 *   - Google Tag Manager dataLayer (if GTM is configured)
 *   - gtag() for GA4 / Google Ads (only when loaded directly, not via GTM)
 *   - Meta Pixel fbq() (standard event names where Meta defines them)
 *
 * Duplicate protection: events passed with a dedupeKey fire once per page
 * session. Lead is always keyed by the submissionId, so a repeated submit of the
 * same form session can never count twice.
 */
import { trackingConfig } from "./config";
import { readConsent } from "./consent";

export type JsdEventName =
  | "PageView"
  | "ViewContent"
  | "Contact"
  | "Lead"
  | "WhatsAppClick"
  | "ProductEnquiry"
  | "BusinessEnquiry"
  | "DealerEnquiry"
  | "FormSubmissionSuccess";

const GA4_NAMES: Record<JsdEventName, string> = {
  PageView: "page_view",
  ViewContent: "view_content",
  Contact: "contact",
  Lead: "generate_lead",
  WhatsAppClick: "whatsapp_click",
  ProductEnquiry: "product_enquiry",
  BusinessEnquiry: "business_enquiry",
  DealerEnquiry: "dealer_enquiry",
  FormSubmissionSuccess: "form_submission_success",
};

/** Events Meta defines as standard. Everything else is sent as a custom event. */
const META_STANDARD: Partial<Record<JsdEventName, string>> = {
  PageView: "PageView",
  ViewContent: "ViewContent",
  Contact: "Contact",
  Lead: "Lead",
};

type Params = Record<string, string | number | boolean | string[] | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const sentKeys = new Set<string>();

/**
 * Sends one event. Returns true if it was dispatched to at least one
 * integration. Returns false when consent is missing, the event was already
 * sent, or no integration is loaded.
 */
export function trackEvent(
  name: JsdEventName,
  params: Params = {},
  dedupeKey?: string,
  options?: { eventId?: string },
): boolean {
  if (typeof window === "undefined") return false;

  if (dedupeKey) {
    const key = `${name}|${dedupeKey}`;
    if (sentKeys.has(key)) return false;
    sentKeys.add(key);
  }

  const consent = readConsent();
  if (!consent) return false;

  const cleanParams = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined)) as Params;
  let dispatched = false;

  if (consent.analytics) {
    if (trackingConfig.gtmId) {
      if (!Array.isArray(window.dataLayer)) window.dataLayer = [];
      window.dataLayer.push({ event: GA4_NAMES[name], jsd_event: name, ...cleanParams });
      dispatched = true;
    } else if (trackingConfig.ga4Id && typeof window.gtag === "function") {
      window.gtag("event", GA4_NAMES[name], cleanParams);
      dispatched = true;
    }
  }

  if (consent.marketing) {
    if (typeof window.fbq === "function") {
      const standard = META_STANDARD[name];
      const metaOptions = options?.eventId ? { eventID: options.eventId } : undefined;
      if (standard) window.fbq("track", standard, cleanParams, metaOptions);
      else window.fbq("trackCustom", name, cleanParams, metaOptions);
      dispatched = true;
    }

    if (name === "Lead" && trackingConfig.googleAdsId && trackingConfig.googleAdsLeadLabel) {
      if (trackingConfig.gtmId) {
        // Fire the Ads conversion through GTM. Trigger on the jsd_event value "Lead".
        window.dataLayer?.push({ event: "jsd_ads_conversion", jsd_event: "Lead", send_to: `${trackingConfig.googleAdsId}/${trackingConfig.googleAdsLeadLabel}` });
        dispatched = true;
      } else if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", { send_to: `${trackingConfig.googleAdsId}/${trackingConfig.googleAdsLeadLabel}` });
        dispatched = true;
      }
    }
  }

  return dispatched;
}
