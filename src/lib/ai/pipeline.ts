import { getAiConfig } from "./config";
import { detectStyle, exactRefusal, fallbackPreamble, quotaFallbackPreamble, localSmallTalkOrFaq, isOffTopicBlocked, isAllowedTopic, redactPII } from "./local";
import { buildSystemPrompt } from "./prompt";
import { generateGeminiReply, type GeminiHistoryMessage, type GeminiFailure } from "./gemini";
import { getStoreContext, type StoreContext, type StoreProduct } from "./store-context";
import { reserveAiCall, recordGeminiFailure } from "./usage-store";
import { cacheKey, getCachedAnswer, setCachedAnswer } from "./response-cache";
import { respondToText, type BotContent } from "@/lib/chatbot/engine";
import { getChatProduct } from "@/lib/chatbot/data";
import { t, type Locale } from "@/lib/chatbot/i18n";
import { site } from "@/data/site";

export interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantInput {
  message: string;
  locale: Locale;
  history: ChatHistoryItem[];
  site: "website" | "store";
}

export interface AssistantOutput {
  reply: string;
  mode: "local" | "blocked" | "ai" | "cache" | "fallback";
  retryAfterSeconds?: number;
}

function botContentToText(content: BotContent, locale: Locale): string {
  switch (content.kind) {
    case "text":
      return t(locale, content.key, content.params);
    case "product": {
      const product = getChatProduct(content.slug);
      if (!product) return "";
      return `${product.name}. ${product.summary} Packs: ${product.packs
        .map((pack) => `${pack.size}${pack.price !== null ? ` ₹${pack.price}` : " price on request"}`)
        .join(", ")}`;
    }
    case "productList":
      return content.slugs
        .map((slug) => getChatProduct(slug)?.name)
        .filter(Boolean)
        .join(", ");
    case "links":
      return content.links
        .map((link) => `${t(locale, link.labelKey, link.params)}: ${link.href}`)
        .join("\n");
    case "support":
      return `WhatsApp: ${site.whatsapp.display}; Phone: ${site.phones
        .map((phone) => phone.display)
        .join(", ")}; Contact: ${site.url}/contact`;
    case "aiText":
      return content.text;
  }
}

function supportFooter(style: "en" | "ta" | "tanglish"): string {
  const phone = site.whatsapp.display;
  if (style === "ta") {
    return `வாட்ஸ்அப்: ${phone} | தொடர்பு: ${site.url}/contact`;
  }
  if (style === "tanglish") {
    return `WhatsApp: ${phone} | Contact: ${site.url}/contact`;
  }
  return `WhatsApp: ${phone} | Contact: ${site.url}/contact`;
}

function ruleFallbackReply(message: string, locale: Locale, style: "en" | "ta" | "tanglish"): string {
  const result = respondToText(message, { name: "menu" }, locale);
  const text = result.messages
    .map((content) => botContentToText(content, locale))
    .filter(Boolean)
    .join("\n\n");
  if (!text) return supportFooter(style);
  return `${text}\n\n${supportFooter(style)}`;
}

function buildFallbackReply(
  message: string,
  locale: Locale,
  style: "en" | "ta" | "tanglish",
  preamble: string,
): string {
  const body = ruleFallbackReply(message, locale, style);
  return `${preamble}\n\n${body}`;
}

function storeFallbackFooter(context: StoreContext | null, style: "en" | "ta" | "tanglish"): string {
  const phone = context?.contact.whatsappDisplay || site.whatsapp.display;
  const storeUrl = context?.storeUrl || getAiConfig().storeUrl;
  if (style === "ta") {
    return `வாட்ஸ்அப்: ${phone} | ஸ்டோர்: ${storeUrl}`;
  }
  return `WhatsApp: ${phone} | Store: ${storeUrl}`;
}

function productFallbackLine(
  product: StoreProduct,
  style: "en" | "ta" | "tanglish",
): string {
  const priceText = (price: number | null) => {
    if (price === null) {
      return style === "ta" ? "விலை விசாரணையில்" : "price on request";
    }
    return `₹${new Intl.NumberFormat("en-IN").format(price)}`;
  };
  const stockText = (inStock: boolean) => {
    if (style === "ta") return inStock ? "ஸ்டாக்கில் உள்ளது" : "ஸ்டாக் இல்லை";
    return inStock ? "in stock" : "out of stock";
  };
  const packs = product.packs
    .map((pack) => `${pack.size}: ${priceText(pack.price)}, ${stockText(pack.inStock)}`)
    .join(" | ");
  return `- ${product.name} — ${packs}${product.url ? ` — ${product.url}` : ""}`;
}

function storeFallbackReply(
  message: string,
  style: "en" | "ta" | "tanglish",
  preamble: string,
  context: StoreContext | null,
): string {
  if (!context) {
    const unavailable =
      style === "ta"
        ? "ஸ்டோர் பொருள் விலை மற்றும் ஸ்டாக் தரவை இப்போது பெற முடியவில்லை. தயவுசெய்து ஸ்டோரைப் பார்க்கவும் அல்லது JSD குழுவைத் தொடர்புகொள்ளவும். நான் விலை அல்லது ஸ்டாக்கை ஊகிக்க மாட்டேன்."
        : "Live store prices and stock could not be retrieved right now. Please check the store or contact the JSD team. I won't guess prices or stock.";
    return `${preamble}\n\n${unavailable}\n\n${storeFallbackFooter(null, style)}`;
  }

  const stop = new Set([
    "paint",
    "paints",
    "jsd",
    "product",
    "products",
    "price",
    "prices",
    "cost",
    "need",
    "want",
    "show",
    "the",
    "and",
    "with",
    "for",
    "store",
    "online",
  ]);
  const tokens = message
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((token) => token.length >= 3 && !stop.has(token));

  const matches =
    tokens.length > 0
      ? context.products
          .map((product, index) => {
            const haystack = [
              product.name,
              product.slug,
              product.summary,
              product.categories.join(" "),
            ]
              .join(" ")
              .toLowerCase();
            let score = 0;
            for (const token of tokens) if (haystack.includes(token)) score += 1;
            return { product, score, index };
          })
          .filter((item) => item.score > 0)
          .sort((a, b) => b.score - a.score || a.index - b.index)
          .slice(0, 4)
          .map((item) => item.product)
      : [];

  if (matches.length) {
    const intro =
      style === "ta"
        ? "ஸ்டோரில் உள்ள பொருந்தும் பொருட்கள் (நேரடி விலை):"
        : "Matching products in the store (live prices):";
    return `${preamble}\n\n${intro}\n${matches
      .map((product) => productFallbackLine(product, style))
      .join("\n")}\n\n${storeFallbackFooter(context, style)}`;
  }

  const generic =
    style === "ta"
      ? "தற்போதைய ஸ்டோர் பட்டியலில் பொருந்தும் பொருளைக் கண்டறிய முடியவில்லை. தயவுசெய்து ஸ்டோரைப் பார்க்கவும் அல்லது JSD குழுவைத் தொடர்புகொள்ளவும்."
      : "I couldn't find a matching product in the current store catalogue. Please browse the store or contact the JSD team.";
  return `${preamble}\n\n${generic}\n${context.links.shop ?? context.storeUrl}\n\n${storeFallbackFooter(context, style)}`;
}

function isCacheableAiQuestion(message: string, history: ChatHistoryItem[]): boolean {
  if (history.length > 0) return false;
  const lower = message.toLowerCase();
  // Never cache live price, stock, order or personal questions.
  if (
    /\b(price|prices|cost|rate|stock|available|availability|buy|order|cart|checkout|track|tracking|deliver|delivery|shipping|refund|return|payment|pay|upi|card|offer|discount|rupee|₹|litre|liter|sq\s*ft|square\s*feet|my\s+account|my\s+order)\b/i.test(
      lower,
    ) ||
    /\d/.test(lower)
  ) {
    return false;
  }
  return /\b(what|how|why|which|difference|compare|guide|tips|steps|prepare|preparation|primer|waterproof|damp|dampness|paint|painting|colour|color|best|choose|recommend|coverage|drying|warranty|policy|faq|about|company|plan|dealer|distributor|surface|finish|matte|glossy|ceiling|terrace|exterior|interior)\b/i.test(
    lower,
  );
}

function needsStoreContext(siteTarget: "website" | "store", message: string): boolean {
  if (siteTarget === "store") return true;
  return /\b(online\s*store|store|shop|buy|order|cart|checkout|stock|available|availability|deliver|shipping|ship|return|refund|payment|pay|track|account|price|rupaye|₹)\b/i.test(
    message,
  );
}

function sanitizeModelReply(raw: string): string | null {
  const config = getAiConfig();
  let text = raw
    .replace(/```+/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
  if (config.apiKey && text.includes(config.apiKey)) return null;
  if (/\bAIza[0-9A-Za-z_-]{20,}\b/.test(text)) return null;
  if (text.length > 3500) text = `${text.slice(0, 3500).trimEnd()}…`;
  return text.length ? text : null;
}

export async function processAssistant(
  input: AssistantInput,
  visitorKey: string,
): Promise<AssistantOutput> {
  const config = getAiConfig();
  const message = input.message.trim().slice(0, config.maxMessageChars);
  if (!message) {
    return { reply: exactRefusal(detectStyle("", input.locale)), mode: "local" };
  }
  const style = detectStyle(message, input.locale);

  // Local free handlers: greetings, thanks, prompt-injection refusals, PII warnings, verified FAQs.
  const local = localSmallTalkOrFaq(message, style);
  if (local) return { reply: local.reply, mode: local.mode };

  // Server-side topic restriction (does not rely on the model's system prompt).
  if (isOffTopicBlocked(message) || !isAllowedTopic(message, input.history.length > 0)) {
    return { reply: exactRefusal(style), mode: "blocked" };
  }

  const safeMessage = redactPII(message).slice(0, config.maxMessageChars);
  const safeHistory: GeminiHistoryMessage[] = input.history
    .slice(-config.historyMessages)
    .map((item) => ({
      role: item.role,
      content: redactPII(item.content).slice(0, 1200),
    }))
    .filter((item) => item.content.trim().length > 0);

  const cacheable = isCacheableAiQuestion(safeMessage, safeHistory);
  const cache = cacheKey([
    "ai-faq",
    config.model,
    input.site,
    input.locale,
    safeMessage,
  ]);
  if (cacheable) {
    const cached = getCachedAnswer(cache);
    if (cached) return { reply: cached, mode: "cache" };
  }

  const storeContext = needsStoreContext(input.site, message) ? await getStoreContext() : null;
  const fallbackForSite = (preamble: string) =>
    input.site === "store"
      ? storeFallbackReply(message, style, preamble, storeContext)
      : buildFallbackReply(message, input.locale, style, preamble);

  if (!config.apiKey) {
    return {
      reply: fallbackForSite(fallbackPreamble(style)),
      mode: "fallback",
    };
  }

  const reservation = await reserveAiCall(visitorKey);
  if (!reservation.allowed) {
    return {
      reply: fallbackForSite(quotaFallbackPreamble(style)),
      mode: "fallback",
      retryAfterSeconds: reservation.retryAfterSeconds,
    };
  }

  const systemPrompt = buildSystemPrompt({
    site: input.site,
    locale: input.locale,
    storeContext,
  });

  const result = await generateGeminiReply({
    systemPrompt,
    history: safeHistory,
    message: safeMessage,
  });

  if (result.ok) {
    const clean = sanitizeModelReply(result.text);
    if (!clean) {
      await recordGeminiFailure("invalid");
      return {
        reply: fallbackForSite(fallbackPreamble(style)),
        mode: "fallback",
      };
    }
    if (cacheable) setCachedAnswer(cache, clean);
    return { reply: clean, mode: "ai" };
  }

  const failure: GeminiFailure = result.kind;
  if (failure !== "not_configured") {
    await recordGeminiFailure(
      failure === "quota"
        ? "quota"
        : failure === "timeout"
          ? "timeout"
          : failure === "network"
            ? "network"
            : "server",
    );
  }
  return {
    reply: fallbackForSite(fallbackPreamble(style)),
    mode: "fallback",
  };
}
