/**
 * Safe redirects for admin authentication.
 *
 * The request origin behind Hostinger's proxy can be an internal address
 * (e.g. 0.0.0.0:3000), so redirects are built from the configured public site
 * origin (NEXT_PUBLIC_SITE_URL) instead of request.url. Destinations are
 * restricted to local /admin paths to prevent open redirects. If the origin is
 * missing or invalid, a relative Location is returned (the browser resolves it
 * against the real public origin), never an untrusted absolute URL.
 */
import { NextResponse } from "next/server";

const INTERNAL_HOSTS = new Set(["0.0.0.0", "127.0.0.1", "localhost", "::1", "[::1]"]);

/** Trusted public origin from NEXT_PUBLIC_SITE_URL, or null if unusable. */
export function trustedSiteOrigin(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (!url.hostname || INTERNAL_HOSTS.has(url.hostname.toLowerCase())) return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** Restrict a redirect target to an intended local /admin path. */
export function normalizeAdminLocation(path: string): string {
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("\\") ||
    /[\r\n]/.test(path)
  ) {
    return "/admin";
  }
  try {
    const parsed = new URL(path, "https://admin.local");
    // Reject anything that parsed to a different origin (absolute/protocol-relative).
    if (parsed.origin !== "https://admin.local") return "/admin";
    if (!(parsed.pathname === "/admin" || parsed.pathname.startsWith("/admin/"))) return "/admin";
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return "/admin";
  }
}

/** 303 redirect to a validated local admin path on the trusted public origin. */
export function adminRedirect(path: string, status = 303): NextResponse {
  const location = normalizeAdminLocation(path);
  const origin = trustedSiteOrigin();
  const response = origin
    ? NextResponse.redirect(new URL(location, origin), status)
    : new NextResponse(null, { status, headers: { Location: location } });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
