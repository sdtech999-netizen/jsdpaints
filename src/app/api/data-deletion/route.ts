import { validateDeletionRequest } from "@/lib/deletion/schema";
import { DeletionStorageError, saveDeletionRequest } from "@/lib/server/deletion-store";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { getClientIp, hashIp, isSameOrigin, jsonResponse, readJsonBody } from "@/lib/server/request";
import { site } from "@/data/site";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };
const FALLBACK_MESSAGE =
  "We could not record your request right now. Please contact JSD Paints on WhatsApp or call us so we can help.";

export async function GET() {
  return jsonResponse({ ok: false, message: "Method not allowed." }, 405, { Allow: "POST" });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, message: "Request rejected." }, 403);
  }

  const ip = getClientIp(request);
  const limit = consumeRateLimit(`data-deletion:${ip}`, RATE_LIMIT);
  if (!limit.allowed) {
    return jsonResponse(
      { ok: false, message: "Too many requests from this connection. Please try again later." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonBody(request);
  if (body === null) {
    return jsonResponse({ ok: false, message: "The request could not be read. Please try again." }, 400);
  }

  const result = validateDeletionRequest(body, { serverChecks: true });
  if (!result.ok) {
    const hasSpamSignal = "website" in result.errors || "startedAt" in result.errors;
    return jsonResponse(
      {
        ok: false,
        message: hasSpamSignal
          ? "Your request could not be accepted. Please check the form and try again."
          : "Please correct the highlighted fields.",
        errors: hasSpamSignal ? undefined : result.errors,
      },
      400,
    );
  }

  try {
    const stored = await saveDeletionRequest(result.data, {
      ipHash: hashIp(ip, process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || site.url),
      userAgent: request.headers.get("user-agent") ?? "",
    });
    console.info(`[deletion] recorded request ${stored.id.slice(0, 8)}`);
    return jsonResponse(
      {
        ok: true,
        reference: stored.id.slice(0, 8).toUpperCase(),
        message:
          "Your request has been recorded for review by an authorised JSD Paints administrator. We may contact you to verify your identity before processing the request.",
      },
      201,
    );
  } catch (error) {
    if (!(error instanceof DeletionStorageError)) {
      console.error("[deletion] unexpected error while saving");
    }
    return jsonResponse({ ok: false, message: FALLBACK_MESSAGE }, 503);
  }
}
