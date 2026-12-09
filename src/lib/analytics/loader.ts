/**
 * Loads tracking scripts only after the matching consent category is granted.
 * Each script is injected at most once per page load.
 */
import { trackingConfig } from "./config";
import type { ConsentState } from "./consent";

const loaded = new Set<string>();

function injectScript(id: string, src: string) {
  if (loaded.has(id) || document.getElementById(id)) {
    loaded.add(id);
    return;
  }
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
  loaded.add(id);
}

function ensureDataLayer() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // gtag must push the Arguments object, not an array, for Google to read it.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      (window.dataLayer as unknown[]).push(arguments);
    };
  }
}

function setConsentMode(consent: ConsentState) {
  ensureDataLayer();
  // Consent Mode v2: the "default" state is sent once, before any tag loads.
  if (!loaded.has("consent-default")) {
    loaded.add("consent-default");
    window.gtag?.("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
  }
  window.gtag?.("consent", "update", {
    ad_storage: consent.marketing ? "granted" : "denied",
    ad_user_data: consent.marketing ? "granted" : "denied",
    ad_personalization: consent.marketing ? "granted" : "denied",
    analytics_storage: consent.analytics ? "granted" : "denied",
  });
}

function loadMetaPixel(pixelId: string) {
  if (loaded.has("meta-init")) return;
  loaded.add("meta-init");
  if (!window.fbq) {
    // Minimal queueing stub, equivalent to Meta's standard base code.
    const queue: unknown[] = [];
    const fbq = function fbq(...args: unknown[]) {
      queue.push(args);
    } as unknown as Window["fbq"] & { queue: unknown[]; loaded: boolean; version: string; push: unknown };
    Object.assign(fbq, { queue, loaded: true, version: "2.0", push: fbq });
    window.fbq = fbq as NonNullable<Window["fbq"]>;
  }
  injectScript("jsd-meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq?.("init", pixelId);
}

/** Call with the latest consent state. Safe to call repeatedly. */
export function loadTracking(consent: ConsentState) {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  if (consent.analytics || consent.marketing) {
    setConsentMode(consent);
  }

  if (consent.analytics && trackingConfig.gtmId) {
    ensureDataLayer();
    window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
    injectScript("jsd-gtm", `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(trackingConfig.gtmId)}`);
  } else if (consent.analytics && trackingConfig.ga4Id) {
    ensureDataLayer();
    injectScript("jsd-gtag", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(trackingConfig.ga4Id)}`);
    window.gtag?.("js", new Date());
    // page_view is sent by our own PageView event, so disable the automatic one.
    window.gtag?.("config", trackingConfig.ga4Id, { send_page_view: false });
  }

  if (consent.marketing && trackingConfig.googleAdsId && !trackingConfig.gtmId && !trackingConfig.ga4Id) {
    ensureDataLayer();
    injectScript("jsd-gtag", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(trackingConfig.googleAdsId)}`);
    window.gtag?.("js", new Date());
    window.gtag?.("config", trackingConfig.googleAdsId, { send_page_view: false });
  } else if (consent.marketing && trackingConfig.googleAdsId && trackingConfig.ga4Id && !trackingConfig.gtmId) {
    window.gtag?.("config", trackingConfig.googleAdsId, { send_page_view: false });
  }

  if (consent.marketing && trackingConfig.metaPixelId) {
    loadMetaPixel(trackingConfig.metaPixelId);
  }
}
