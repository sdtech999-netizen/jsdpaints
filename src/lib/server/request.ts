import { createHash } from "node:crypto";
import { LIMITS } from "@/lib/leads/schema";
import { site } from "@/data/site";

/**
 * Best-effort client IP. Prefers headers set by a trusted edge (Cloudflare,
 * Vercel/Nginx real-ip) and falls back to the last X-Forwarded-For hop, which
 * is the one added by the nearest proxy rather than supplied by the client.
 */
export function getClientIp(request: Request): string {
  const cf = request.headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((part) => part.trim()).filter(Boolean);
    if (parts.length) return parts[parts.length - 1];
  }
  return "unknown";
}

/** Salted, truncated hash so raw IP addresses are not stored with leads. */
export function hashIp(ip: string, salt: string): string {
  return createHash("sha256").update(`${salt}|${ip}`).digest("hex").slice(0, 16);
}

/**
 * CSRF-style check for state-changing requests: when a browser sends an Origin
 * header it must match this request's host. Requests without Origin (e.g. curl
 * or same-site form posts from older browsers) are allowed only if the
 * Sec-Fetch-Site header is not cross-site.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      if (host && originHost === host) return true;
      return originHost === new URL(site.url).host;
    } catch {
      return false;
    }
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  return !fetchSite || fetchSite === "same-origin" || fetchSite === "none";
}

/**
 * Reads a JSON body with a hard byte limit. Returns null if too large or invalid.
 * The body is read as a stream and abandoned as soon as it exceeds the limit, so
 * an oversized request cannot be buffered fully into memory even when it omits
 * Content-Length (e.g. a chunked request).
 */
export async function readJsonBody(request: Request): Promise<unknown | null> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > LIMITS.maxBodyBytes) return null;

  const decoder = new TextDecoder();
  let text: string;

  if (request.body) {
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        total += value.byteLength;
        if (total > LIMITS.maxBodyBytes) {
          await reader.cancel().catch(() => undefined);
          return null;
        }
        chunks.push(value);
      }
    } catch {
      return null;
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    text = decoder.decode(merged);
  } else {
    text = await request.text();
    if (text.length > LIMITS.maxBodyBytes) return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}
