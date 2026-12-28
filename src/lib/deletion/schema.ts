import { cleanText, normalisePhone } from "@/lib/leads/schema";

export const DELETION_PLATFORMS = [
  "Facebook",
  "Instagram",
  "WhatsApp",
  "Website",
  "Online Store",
  "Mobile App",
  "Other / Multiple",
] as const;

export type DeletionPlatform = (typeof DELETION_PLATFORMS)[number];

export const DELETION_REQUEST_TYPES = [
  "Delete all personal data",
  "Delete specific data",
  "Withdraw consent",
  "Disconnect integration",
  "Other",
] as const;

export type DeletionRequestType = (typeof DELETION_REQUEST_TYPES)[number];

export const DELETION_LIMITS = {
  name: 100,
  email: 120,
  accountReference: 200,
  details: 2000,
  maxBodyBytes: 16 * 1024,
  minFillMs: 2500,
  maxFormAgeMs: 6 * 60 * 60 * 1000,
} as const;

export interface DataDeletionInput {
  name: string;
  phone: string;
  email: string;
  platform: DeletionPlatform;
  requestType: DeletionRequestType;
  accountReference: string;
  details: string;
  confirmed: true;
}

export type DeletionField =
  | "name"
  | "phone"
  | "email"
  | "platform"
  | "requestType"
  | "accountReference"
  | "details"
  | "confirm"
  | "startedAt"
  | "website";

export type DeletionFieldErrors = Partial<Record<DeletionField, string>>;

export type DeletionValidationResult =
  | { ok: true; data: DataDeletionInput }
  | { ok: false; errors: DeletionFieldErrors };

const EMAIL_PATTERN = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[a-z]{2,}$/i;

function oneOf<T extends readonly string[]>(list: T, value: unknown): value is T[number] {
  return typeof value === "string" && (list as readonly string[]).includes(value);
}

export function validateDeletionRequest(
  raw: unknown,
  options: { serverChecks?: boolean; now?: number } = {},
): DeletionValidationResult {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: DeletionFieldErrors = {};
  const now = options.now ?? Date.now();

  if (typeof input.website === "string" && input.website.trim() !== "") {
    errors.website = "Your request could not be accepted.";
  }

  const name = cleanText(input.name, DELETION_LIMITS.name);
  if (name.length < 2 || !/\p{L}/u.test(name)) {
    errors.name = "Please enter your full name.";
  }

  const phoneRaw = typeof input.phone === "string" ? input.phone.trim() : "";
  const phone = phoneRaw ? normalisePhone(phoneRaw) : "";
  if (phoneRaw && !phone) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  const email = cleanText(input.email, DELETION_LIMITS.email).toLowerCase();
  if (email && (!EMAIL_PATTERN.test(email) || email.length > DELETION_LIMITS.email)) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }
  if (!phone && !email && !errors.phone && !errors.email) {
    errors.email = "Please provide a mobile number or email address so we can contact you.";
  }

  let platform: DeletionPlatform | "" = "";
  if (!oneOf(DELETION_PLATFORMS, input.platform)) {
    errors.platform = "Select the platform or service your request relates to.";
  } else {
    platform = input.platform;
  }

  let requestType: DeletionRequestType | "" = "";
  if (!oneOf(DELETION_REQUEST_TYPES, input.requestType)) {
    errors.requestType = "Select the type of request.";
  } else {
    requestType = input.requestType;
  }

  const accountReference = cleanText(input.accountReference, DELETION_LIMITS.accountReference);
  const details = cleanText(input.details, DELETION_LIMITS.details, { multiline: true });
  if (details.length < 10) {
    errors.details = "Please describe your request in at least 10 characters.";
  }

  if (input.confirm !== true) {
    errors.confirm = "Please confirm that the information is accurate and you are authorised to make this request.";
  }

  if (options.serverChecks) {
    const startedAt = typeof input.startedAt === "number" ? input.startedAt : NaN;
    if (!Number.isFinite(startedAt)) {
      errors.startedAt = "Please try again.";
    } else if (now - startedAt < DELETION_LIMITS.minFillMs || now - startedAt > DELETION_LIMITS.maxFormAgeMs) {
      errors.startedAt = "Please take a moment to check the form and try again.";
    }
  }

  if (Object.keys(errors).length > 0 || !platform || !requestType) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      phone: phone ? `+91${phone}` : "",
      email,
      platform,
      requestType,
      accountReference,
      details,
      confirmed: true,
    },
  };
}
