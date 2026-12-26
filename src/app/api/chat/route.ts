import { consumeMinuteLimit } from "@/lib/ai/usage-store";
import { processAssistant, type ChatHistoryItem } from "@/lib/ai/pipeline";
import { getAiConfig } from "@/lib/ai/config";
import { corsHeaders, isOriginAllowed, requestOrigin } from "@/lib/ai/origin";
import { detectStyle, rateLimitReply, tooLongReply, resolveLocale } from "@/lib/ai/local";
import { getClientIp, hashIp, jsonResponse, readJsonBody } from "@/lib/server/request";
import { site } from "@/data/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function chatJson(body: unknown, status = 200, origin: string | null = null, extra: Record<string, string> = {}) {
  return jsonResponse(body, status, { ...corsHeaders(origin), ...extra });
}

export async function OPTIONS(request: Request) {
  if (!isOriginAllowed(request)) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, {
    status: 204,
    headers: { ...corsHeaders(requestOrigin(request)), "Cache-Control": "no-store" },
  });
}

export async function GET() {
  return jsonResponse({ ok: false, message: "Method not allowed." }, 405, { Allow: "POST, OPTIONS" });
}

function normalizeHistory(raw: unknown, maxItems: number): ChatHistoryItem[] {
  if (!Array.isArray(raw)) return [];
  const items: ChatHistoryItem[] = [];
  for (const entry of raw.slice(-maxItems * 2)) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    const role = record.role === "assistant" ? "assistant" : record.role === "user" ? "user" : null;
    const content = typeof record.content === "string" ? record.content.trim() : "";
    if (!role || !content) continue;
    items.push({ role, content: content.slice(0, 1200) });
  }
  return items.slice(-maxItems);
}

function visitorKeyFor(request: Request): string {
  const config = getAiConfig();
  const ip = getClientIp(request);
  let identity = ip;
  if (identity === "unknown") {
    const supplied = request.headers.get("x-jsd-visitor")?.trim() ?? "";
    identity = /^[A-Za-z0-9_-]{8,64}$/.test(supplied) ? `visitor:${supplied}` : "unknown";
  }
  const salt = process.env.AI_IP_SALT || process.env.ADMIN_SESSION_SECRET || site.url;
  return hashIp(identity, `jsd-ai|${salt}`);
}

export async function POST(request: Request) {
  const origin = requestOrigin(request);
  if (!isOriginAllowed(request)) {
    return chatJson({ ok: false, message: "Origin not allowed." }, 403);
  }

  const body = await readJsonBody(request);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return chatJson({ ok: false, message: "Invalid request." }, 400, origin);
  }
  const input = body as Record<string, unknown>;
  if (typeof input.message !== "string") {
    return chatJson({ ok: false, message: "Message is required." }, 400, origin);
  }

  const config = getAiConfig();
  const message = input.message.trim();
  const locale = resolveLocale(typeof input.locale === "string" ? input.locale : undefined, message);
  const style = detectStyle(message, locale);
  if (!message) {
    return chatJson({ ok: false, message: "Message is required." }, 400, origin);
  }
  if (message.length > config.maxMessageChars) {
    return chatJson(
      {
        ok: false,
        error: "message_too_long",
        message: tooLongReply(style, config.maxMessageChars),
      },
      400,
      origin,
    );
  }

  const history = normalizeHistory(input.history, config.historyMessages);
  const targetSite = input.site === "store" ? "store" : "website";
  const visitorKey = visitorKeyFor(request);

  const minute = await consumeMinuteLimit(visitorKey);
  if (!minute.allowed) {
    return chatJson(
      {
        ok: true,
        reply: rateLimitReply(style, minute.retryAfterSeconds),
        mode: "limited",
        retryAfterSeconds: minute.retryAfterSeconds,
      },
      200,
      origin,
      { "Retry-After": String(minute.retryAfterSeconds) },
    );
  }

  try {
    const result = await processAssistant(
      { message, locale, history, site: targetSite },
      visitorKey,
    );
    return chatJson(
      {
        ok: true,
        reply: result.reply,
        mode: result.mode,
        ...(result.retryAfterSeconds ? { retryAfterSeconds: result.retryAfterSeconds } : {}),
      },
      200,
      origin,
    );
  } catch {
    console.error("[ai] chat request failed");
    return chatJson(
      {
        ok: true,
        reply:
          style === "ta"
            ? "இப்போது பதிலளிக்க முடியவில்லை. வாட்ஸ்அப்பில் JSD குழுவைத் தொடர்புகொள்ளவும் அல்லது முகப்பு மெனுவில் உள்ள விருப்பங்களைப் பயன்படுத்தவும்."
            : style === "tanglish"
              ? "Ippo reply panna mudiyala. WhatsApp-la JSD team-a contact pannunga illa menu options use pannunga."
              : "I couldn't reply just now. Please contact the JSD team on WhatsApp or use the menu options.",
        mode: "fallback",
      },
      200,
      origin,
    );
  }
}
