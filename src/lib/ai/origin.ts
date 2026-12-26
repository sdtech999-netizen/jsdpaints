import { getAiConfig } from "./config";

export function requestOrigin(request: Request): string | null {
  const origin = request.headers.get("origin");
  return origin ? origin.replace(/\/$/, "") : null;
}

export function isOriginAllowed(request: Request): boolean {
  const origin = requestOrigin(request);
  if (!origin) return true;
  return getAiConfig().allowedOrigins.includes(origin);
}

export function corsHeaders(origin: string | null): Record<string, string> {
  if (!origin) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    Vary: "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-jsd-visitor",
    "Access-Control-Max-Age": "600",
  };
}
