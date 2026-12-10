import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/leads/schema";
import { getProductBySlug, getPublishedProductSlugs } from "@/lib/catalog/products";
import { getPlan, plans } from "@/data/plans";
import { site } from "@/data/site";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { getClientIp, hashIp, isSameOrigin, jsonResponse, readJsonBody } from "@/lib/server/request";
import { reserve } from "@/lib/server/dedupe";
import { LeadStorageError, saveLead } from "@/lib/server/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const RATE_LIMIT = { limit: 10, windowMs: 10 * 60 * 1000 };
const FALLBACK_MESSAGE =
  "We could not save your enquiry right now. Please call or WhatsApp the JSD team to send it directly.";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, message: "Request rejected." }, 403);
  }

  const ip = getClientIp(request);
  const limit = consumeRateLimit(`enquiry:${ip}`, RATE_LIMIT);
  if (!limit.allowed) {
    return jsonResponse(
      { ok: false, message: "Too many enquiries from this connection. Please try again later." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonBody(request);
  if (body === null) {
    return jsonResponse({ ok: false, message: "The enquiry could not be read. Please try again." }, 400);
  }

  const result = validateEnquiry(body, {
    productSlugs: await getPublishedProductSlugs(),
    planSlugs: plans.map((plan) => plan.slug),
    serverChecks: true,
  });
  if (!result.ok) {
    // Honeypot and timing failures are reported generically so bots learn nothing useful.
    const hasSpamSignal = "form" in result.errors || "startedAt" in result.errors;
    return jsonResponse(
      {
        ok: false,
        message: hasSpamSignal
          ? "Your submission could not be accepted. Please check the form and try again."
          : "Please correct the highlighted fields.",
        errors: hasSpamSignal ? undefined : result.errors,
      },
      400,
    );
  }

  const lead = result.data;
  const reservation = reserve(lead);
  if (!reservation.reserved) {
    return jsonResponse({ ok: true, stored: false, duplicate: true });
  }

  const productName = lead.productSlug ? (await getProductBySlug(lead.productSlug))?.name ?? "" : "";
  const planName = lead.planSlug ? getPlan(lead.planSlug)?.name ?? "" : "";

  try {
    const stored = await saveLead(lead, {
      productName,
      planName,
      ipHash: hashIp(ip, process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || site.url),
      userAgent: request.headers.get("user-agent") ?? "",
    });
    console.info(`[leads] stored ${lead.type} enquiry ${stored.id.slice(0, 8)}`);
    return jsonResponse(
      { ok: true, stored: true, duplicate: false, reference: stored.id.slice(0, 8).toUpperCase() },
      201,
    );
  } catch (error) {
    reservation.release();
    if (!(error instanceof LeadStorageError)) {
      console.error("[leads] unexpected error while saving");
    }
    return jsonResponse({ ok: false, message: FALLBACK_MESSAGE }, 503);
  }
}
