import { createHash } from "node:crypto";
import type { NormalizedLead } from "@/lib/leads/schema";

/**
 * Duplicate protection, per server instance.
 *
 * 1. submissionId: the browser generates one ID per form session. A repeated
 *    POST with the same ID (double-click, network retry) is not stored twice.
 * 2. fingerprint: the same person sending the same enquiry (same phone,
 *    enquiry type, product/plan and message) within 10 minutes is treated as a
 *    duplicate.
 *
 * reserve() must be followed by release() if storage fails, so the visitor can retry.
 */

const SUBMISSION_TTL_MS = 24 * 60 * 60 * 1000;
const FINGERPRINT_TTL_MS = 10 * 60 * 1000;
const MAX_ENTRIES = 10000;

const submissions = new Map<string, number>();
const fingerprints = new Map<string, number>();

function prune(map: Map<string, number>, now: number) {
  if (map.size < MAX_ENTRIES) return;
  for (const [key, expiresAt] of map) {
    if (expiresAt <= now) map.delete(key);
  }
}

function fingerprintOf(lead: NormalizedLead): string {
  return createHash("sha256")
    .update(
      [lead.type, lead.phone, lead.productSlug, lead.planSlug, lead.businessName, lead.message.toLowerCase()].join("|"),
    )
    .digest("hex");
}

export type ReserveResult = { reserved: true; release: () => void } | { reserved: false; reason: "duplicate" };

export function reserve(lead: NormalizedLead): ReserveResult {
  const now = Date.now();
  prune(submissions, now);
  prune(fingerprints, now);

  const submissionKey = `s:${lead.submissionId}`;
  const fingerprintKey = `f:${fingerprintOf(lead)}`;
  const submissionExpiry = submissions.get(submissionKey);
  const fingerprintExpiry = fingerprints.get(fingerprintKey);

  if ((submissionExpiry && submissionExpiry > now) || (fingerprintExpiry && fingerprintExpiry > now)) {
    return { reserved: false, reason: "duplicate" };
  }

  submissions.set(submissionKey, now + SUBMISSION_TTL_MS);
  fingerprints.set(fingerprintKey, now + FINGERPRINT_TTL_MS);

  return {
    reserved: true,
    release: () => {
      submissions.delete(submissionKey);
      fingerprints.delete(fingerprintKey);
    },
  };
}
