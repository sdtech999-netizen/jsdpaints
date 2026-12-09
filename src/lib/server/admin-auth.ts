import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Admin access for the lead dashboard.
 *
 * Configure with environment variables (never commit these):
 *   ADMIN_PASSWORD        required; admin is disabled when unset
 *   ADMIN_SESSION_SECRET  recommended; signs session cookies. If unset, a key is
 *                         derived from ADMIN_PASSWORD.
 *
 * Sessions are an HMAC-signed expiry timestamp in an HttpOnly, SameSite=Strict
 * cookie. Lifetime is 8 hours.
 */

export const ADMIN_COOKIE = "jsd_admin_session";
const SESSION_MS = 8 * 60 * 60 * 1000;

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

function signingKey(): string {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret) return secret;
  return `derived:${sha256(`jsd-admin-key|${process.env.ADMIN_PASSWORD ?? ""}`).toString("hex")}`;
}

export function passwordMatches(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected) return false;
  // Compare digests so the length of the input does not leak through timing.
  return timingSafeEqual(sha256(candidate), sha256(expected));
}

function sign(payload: string): string {
  return createHmac("sha256", signingKey()).update(payload).digest("hex");
}

export function createSessionToken(now = Date.now()): { token: string; maxAgeSeconds: number } {
  const expiresAt = now + SESSION_MS;
  const payload = String(expiresAt);
  return { token: `${payload}.${sign(payload)}`, maxAgeSeconds: Math.floor(SESSION_MS / 1000) };
}

export function verifySessionToken(token: string | undefined | null, now = Date.now()): boolean {
  if (!token || !isAdminConfigured()) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !/^\d+$/.test(payload)) return false;
  if (Number(payload) <= now) return false;
  const expected = Buffer.from(sign(payload), "hex");
  const received = Buffer.from(signature, "hex");
  if (expected.length !== received.length) return false;
  return timingSafeEqual(expected, received);
}

export function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "strict" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
