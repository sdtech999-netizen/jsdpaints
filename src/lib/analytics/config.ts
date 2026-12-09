/**
 * Public tracking identifiers. These are not secrets (they appear in every
 * browser that loads the tags), but they are still supplied through environment
 * variables so no IDs are hard-coded. Leave a variable empty to disable that
 * integration. Invalid formats are ignored rather than injected into the page.
 *
 *   NEXT_PUBLIC_GTM_ID                 GTM-XXXXXXX  (recommended container)
 *   NEXT_PUBLIC_GA4_ID                 G-XXXXXXXXXX (used directly only if GTM is not set)
 *   NEXT_PUBLIC_META_PIXEL_ID          numeric Meta Pixel ID
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          AW-XXXXXXXXX
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  conversion label for the Lead event
 */

function pick(value: string | undefined, pattern: RegExp): string {
  const trimmed = value?.trim() ?? "";
  return pattern.test(trimmed) ? trimmed : "";
}

export const trackingConfig = {
  gtmId: pick(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]{4,12}$/),
  ga4Id: pick(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]{6,12}$/),
  metaPixelId: pick(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{8,20}$/),
  googleAdsId: pick(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-\d{6,14}$/),
  googleAdsLeadLabel: pick(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL, /^[A-Za-z0-9_-]{6,64}$/),
};

export const trackingEnabled =
  Boolean(trackingConfig.gtmId || trackingConfig.ga4Id || trackingConfig.metaPixelId || trackingConfig.googleAdsId);
