/**
 * Server-only AI configuration. Never import this from a client component.
 * The Gemini API key is read only from the server environment (GEMINI_API_KEY).
 */

function intEnv(name: string, fallback: number, min: number, max: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function csvEnv(name: string, fallback: string): string[] {
  const raw = process.env[name]?.trim() || fallback;
  return raw
    .split(",")
    .map((value) => value.trim().replace(/\/$/, ""))
    .filter(Boolean);
}

export interface AiConfig {
  apiKey: string;
  model: string;
  apiBaseUrl: string;
  maxOutputTokens: number;
  timeoutMs: number;
  maxMessageChars: number;
  ratePerMinute: number;
  dailyPerVisitor: number;
  globalDailyLimit: number;
  historyMessages: number;
  failureCooldownSeconds: number;
  quotaCooldownSeconds: number;
  usageStateFile: string;
  allowedOrigins: string[];
  storeCatalogUrl: string;
  storeUrl: string;
  cacheTtlSeconds: number;
}

export function getAiConfig(): AiConfig {
  const production = process.env.NODE_ENV === "production";
  const defaultOrigins = production
    ? "https://jsdpaints.com,https://www.jsdpaints.com,https://store.jsdpaints.com"
    : "https://jsdpaints.com,https://www.jsdpaints.com,https://store.jsdpaints.com,http://localhost:3000,http://127.0.0.1:3000,http://localhost:3100,http://127.0.0.1:3100,http://localhost:8090,http://127.0.0.1:8090";

  return {
    apiKey: process.env.GEMINI_API_KEY?.trim() ?? "",
    // Verified free-tier model (free input/output on the Free tier; limits are shown per project in Google AI Studio).
    model: process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite",
    apiBaseUrl: (
      process.env.GEMINI_API_BASE_URL?.trim() || "https://generativelanguage.googleapis.com"
    ).replace(/\/$/, ""),
    maxOutputTokens: intEnv("GEMINI_MAX_OUTPUT_TOKENS", 500, 64, 2048),
    timeoutMs: intEnv("GEMINI_TIMEOUT_MS", 12000, 1500, 30000),
    maxMessageChars: intEnv("AI_MAX_MESSAGE_CHARS", 500, 50, 500),
    ratePerMinute: intEnv("AI_RATE_PER_MINUTE", 5, 1, 60),
    dailyPerVisitor: intEnv("AI_DAILY_PER_VISITOR", 20, 1, 200),
    // Shared across both JSD sites. Default keeps headroom under a 500 RPD free-tier project limit.
    globalDailyLimit: intEnv("AI_GLOBAL_DAILY_LIMIT", 400, 1, 500),
    historyMessages: intEnv("AI_HISTORY_MESSAGES", 6, 0, 12),
    failureCooldownSeconds: intEnv("AI_FAILURE_COOLDOWN_SECONDS", 120, 0, 3600),
    quotaCooldownSeconds: intEnv("AI_QUOTA_COOLDOWN_SECONDS", 900, 30, 86400),
    usageStateFile:
      process.env.AI_USAGE_STATE_FILE?.trim() ||
      process.env.AI_STATE_FILE?.trim() ||
      "",
    allowedOrigins: csvEnv("AI_ALLOWED_ORIGINS", defaultOrigins),
    storeCatalogUrl:
      process.env.WOOCOMMERCE_CATALOG_URL?.trim() ||
      "https://store.jsdpaints.com/wp-json/jsd/v1/catalog",
    storeUrl: (process.env.WOOCOMMERCE_STORE_URL?.trim() || "https://store.jsdpaints.com").replace(
      /\/$/,
      "",
    ),
    cacheTtlSeconds: intEnv("AI_CACHE_TTL_SECONDS", 21600, 0, 86400),
  };
}
