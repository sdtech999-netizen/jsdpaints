/**
 * Shared enquiry schema and validation.
 *
 * This module is pure TypeScript with no server or browser dependencies, so the
 * same rules run in the EnquiryForm (instant feedback) and in the
 * /api/enquiry route handler (authoritative check). Never trust the client
 * result alone: the server always re-validates.
 */

export const ENQUIRY_TYPES = ["product", "dealer", "business", "general"] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const ENQUIRY_LABELS: Record<EnquiryType, string> = {
  product: "Product enquiry",
  dealer: "Dealer / distributor enquiry",
  business: "Business opportunity enquiry",
  general: "General enquiry",
};

export const INVESTMENT_RANGES = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹2,00,000",
  "₹2,00,000 – ₹4,00,000",
  "₹4,00,000 – ₹10,00,000",
  "Above ₹10,00,000",
  "Need guidance",
] as const;

export const BUSINESS_EXPERIENCE = [
  "No prior paint business experience",
  "Paint shop / retail",
  "Trading / distribution",
  "Painting contractor",
  "Manufacturing / industrial",
  "Other",
] as const;

export const DEALER_BUSINESS_TYPES = [
  "Paint dealer",
  "Distributor",
  "Retailer / hardware store",
  "Existing paint shop owner",
  "Painting contractor",
  "Other",
] as const;

export const DEALER_VOLUMES = [
  "Not sure yet",
  "Occasional orders",
  "Regular monthly orders",
  "Bulk or project supply",
] as const;

export const GENERAL_SUBJECTS = [
  "Product recommendation",
  "Pricing and availability",
  "Bulk / project requirement",
  "Dealer / distributor enquiry",
  "Business opportunity",
  "Other",
] as const;

export const ATTRIBUTION_UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  fbp?: string;
  fbc?: string;
  landingPage?: string;
  referrer?: string;
  pagePath?: string;
}

export interface ConsentSnapshot {
  contact: true;
  analytics: boolean;
  marketing: boolean;
  version: string;
  updatedAt?: string;
}

/** Every field a form can submit. Unused fields are empty strings. */
export interface NormalizedLead {
  type: EnquiryType;
  submissionId: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
  productSlug: string;
  planSlug: string;
  investmentRange: string;
  experience: string;
  businessName: string;
  businessType: string;
  volume: string;
  subject: string;
  attribution: Attribution;
  consent: ConsentSnapshot;
  startedAt: number;
}

export type LeadField =
  | "type"
  | "submissionId"
  | "name"
  | "phone"
  | "email"
  | "city"
  | "message"
  | "productSlug"
  | "planSlug"
  | "investmentRange"
  | "experience"
  | "businessName"
  | "businessType"
  | "volume"
  | "subject"
  | "consent"
  | "startedAt"
  | "form";

export type FieldErrors = Partial<Record<LeadField, string>>;

export const LIMITS = {
  name: 80,
  city: 60,
  email: 120,
  message: 1000,
  businessName: 120,
  attributionValue: 160,
  attributionUrl: 300,
  maxBodyBytes: 16 * 1024,
  minFillMs: 2500,
  maxFormAgeMs: 6 * 60 * 60 * 1000,
} as const;

/** Strip HTML-like tags and control characters, collapse whitespace, cap length. */
export function cleanText(value: unknown, max: number, { multiline = false } = {}): string {
  if (typeof value !== "string") return "";
  let text = value.replace(/<[^>]*>/g, " ");
  // eslint-disable-next-line no-control-regex
  text = text.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, " ");
  text = multiline ? text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : text.replace(/\s+/g, " ");
  return text.trim().slice(0, max);
}

/** Returns the 10-digit Indian mobile number, or null if invalid. */
export function normalisePhone(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const digits = value.replace(/\D/g, "");
  const national =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
  return /^[6-9]\d{9}$/.test(national) ? national : null;
}

const EMAIL_PATTERN = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[a-z]{2,}$/i;

function cleanAttribution(value: unknown): Attribution {
  if (!value || typeof value !== "object") return {};
  const source = value as Record<string, unknown>;
  const result: Attribution = {};
  for (const key of ATTRIBUTION_UTM_KEYS) {
    const cleaned = cleanText(source[key], LIMITS.attributionValue);
    if (cleaned) result[key] = cleaned;
  }
  for (const key of ["gclid", "fbclid", "fbp", "fbc"] as const) {
    const cleaned = cleanText(source[key], LIMITS.attributionValue);
    if (cleaned) result[key] = cleaned;
  }
  for (const key of ["landingPage", "referrer", "pagePath"] as const) {
    const cleaned = cleanText(source[key], LIMITS.attributionUrl);
    if (cleaned) result[key] = cleaned;
  }
  return result;
}

export interface ValidationOptions {
  /** Known product slugs (server passes the catalogue; client passes the same). */
  productSlugs?: readonly string[];
  /** Known plan slugs. */
  planSlugs?: readonly string[];
  /** Include server-only spam and timing checks. */
  serverChecks?: boolean;
  /** Current time in ms, injectable for tests. */
  now?: number;
}

export type ValidationResult =
  | { ok: true; data: NormalizedLead }
  | { ok: false; errors: FieldErrors };

function oneOf<T extends readonly string[]>(list: T, value: unknown): value is T[number] {
  return typeof value === "string" && (list as readonly string[]).includes(value);
}

/**
 * Validate and normalise a raw enquiry payload. Accepts unknown input so it can
 * be used directly on request bodies.
 */
export function validateEnquiry(raw: unknown, options: ValidationOptions = {}): ValidationResult {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: FieldErrors = {};
  const now = options.now ?? Date.now();

  const type = input.type;
  if (!oneOf(ENQUIRY_TYPES, type)) {
    return { ok: false, errors: { type: "Choose a valid enquiry type." } };
  }

  const submissionId = typeof input.submissionId === "string" ? input.submissionId.trim() : "";
  if (!/^[A-Za-z0-9-]{16,64}$/.test(submissionId)) {
    errors.submissionId = "Your form session expired. Please refresh the page and try again.";
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof input.website === "string" && input.website.trim() !== "") {
    errors.form = "Your submission could not be accepted.";
  }

  const name = cleanText(input.name, LIMITS.name);
  if (name.length < 2 || !/\p{L}/u.test(name)) errors.name = "Please enter your name.";

  const phone = normalisePhone(input.phone);
  if (!phone) errors.phone = "Enter a valid 10-digit Indian mobile number.";

  const email = cleanText(input.email, LIMITS.email).toLowerCase();
  if (email && (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email)) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }

  const city = cleanText(input.city, LIMITS.city);
  if (city.length < 2) errors.city = "Please enter your city.";

  const messageRaw = cleanText(input.message, LIMITS.message, { multiline: true });
  if (type === "general" && messageRaw.length < 10) {
    errors.message = "Please add a little more detail (at least 10 characters).";
  }

  let productSlug = "";
  let planSlug = "";
  let investmentRange = "";
  let experience = "";
  let businessName = "";
  let businessType = "";
  let volume = "";
  let subject = "";

  if (type === "product") {
    productSlug = typeof input.productSlug === "string" ? input.productSlug.trim() : "";
    if (!productSlug || (options.productSlugs && !options.productSlugs.includes(productSlug))) {
      errors.productSlug = "This product could not be identified. Please use the enquiry form on a product page.";
    }
  }

  if (type === "business") {
    planSlug = typeof input.planSlug === "string" ? input.planSlug.trim() : "";
    if (!planSlug || (options.planSlugs && !options.planSlugs.includes(planSlug))) {
      errors.planSlug = "Select a business plan.";
    }
    if (!oneOf(INVESTMENT_RANGES, input.investmentRange)) {
      errors.investmentRange = "Select your investment range.";
    } else {
      investmentRange = input.investmentRange;
    }
    if (input.experience) {
      if (oneOf(BUSINESS_EXPERIENCE, input.experience)) experience = input.experience;
      else errors.experience = "Select a valid option.";
    }
  }

  if (type === "dealer") {
    businessName = cleanText(input.businessName, LIMITS.businessName);
    if (businessName.length < 2) errors.businessName = "Enter your business name.";
    if (!oneOf(DEALER_BUSINESS_TYPES, input.businessType)) {
      errors.businessType = "Select your business type.";
    } else {
      businessType = input.businessType;
    }
    if (input.volume) {
      if (oneOf(DEALER_VOLUMES, input.volume)) volume = input.volume;
      else errors.volume = "Select a valid option.";
    }
  }

  if (type === "general") {
    if (!oneOf(GENERAL_SUBJECTS, input.subject)) {
      errors.subject = "Select a subject.";
    } else {
      subject = input.subject;
    }
  }

  let consentContact = false;
  let consentAnalytics = false;
  let consentMarketing = false;
  let consentVersion = "";
  let consentUpdatedAt = "";
  const consentRaw = input.consent;
  if (consentRaw === true) {
    consentContact = true;
  } else if (consentRaw && typeof consentRaw === "object") {
    const snapshot = consentRaw as Record<string, unknown>;
    consentContact = snapshot.contact === true;
    consentAnalytics = snapshot.analytics === true;
    consentMarketing = snapshot.marketing === true;
    consentVersion = cleanText(snapshot.version, 40);
    consentUpdatedAt = cleanText(snapshot.updatedAt, 40);
  }
  if (!consentContact) {
    errors.consent = "Please agree to be contacted about this enquiry.";
  }

  if (options.serverChecks) {
    const startedAt = typeof input.startedAt === "number" ? input.startedAt : NaN;
    if (!Number.isFinite(startedAt)) {
      errors.startedAt = "Please try again.";
    } else if (now - startedAt < LIMITS.minFillMs || now - startedAt > LIMITS.maxFormAgeMs) {
      errors.startedAt = "Please take a moment to check the form and try again.";
    }
  }

  if (Object.keys(errors).length > 0 || !phone) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      type,
      submissionId,
      name,
      phone,
      email,
      city,
      message: messageRaw,
      productSlug,
      planSlug,
      investmentRange,
      experience,
      businessName,
      businessType,
      volume,
      subject,
      attribution: cleanAttribution(input.attribution),
      consent: {
        contact: true,
        analytics: consentAnalytics,
        marketing: consentMarketing,
        version: consentVersion,
        updatedAt: consentUpdatedAt,
      },
      startedAt: typeof input.startedAt === "number" ? input.startedAt : 0,
    },
  };
}
