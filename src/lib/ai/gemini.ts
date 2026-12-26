/**
 * Minimal server-side Gemini REST client (no SDK/dependency). The API key is
 * sent only in the server-to-Google request header; it is never returned,
 * logged or exposed to the browser.
 */
import { getAiConfig } from "./config";

export interface GeminiHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export interface GeminiRequest {
  systemPrompt: string;
  history: GeminiHistoryMessage[];
  message: string;
}

export type GeminiFailure = "not_configured" | "quota" | "timeout" | "network" | "server" | "invalid";

export type GeminiResult =
  | { ok: true; text: string }
  | { ok: false; kind: GeminiFailure };

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: GeminiPart[] };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
  error?: { code?: number; status?: string; message?: string };
}

function buildContents(
  history: GeminiHistoryMessage[],
  message: string,
): Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> {
  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  for (const item of history) {
    const role = item.role === "assistant" ? "model" : "user";
    const text = item.content.trim();
    if (!text) continue;
    const last = contents[contents.length - 1];
    if (last && last.role === role) {
      last.parts[0].text = `${last.parts[0].text}\n${text}`.slice(0, 2500);
    } else {
      contents.push({ role, parts: [{ text: text.slice(0, 1500) }] });
    }
  }
  const finalText = message.trim().slice(0, 1200);
  const last = contents[contents.length - 1];
  if (last && last.role === "user") {
    last.parts[0].text = `${last.parts[0].text}\n${finalText}`;
  } else {
    contents.push({ role: "user", parts: [{ text: finalText }] });
  }
  while (contents.length && contents[0].role === "model") contents.shift();
  return contents;
}

export async function generateGeminiReply(request: GeminiRequest): Promise<GeminiResult> {
  const config = getAiConfig();
  if (!config.apiKey) return { ok: false, kind: "not_configured" };

  const url = `${config.apiBaseUrl}/v1beta/models/${encodeURIComponent(
    config.model,
  )}:generateContent`;

  const body = {
    system_instruction: { parts: [{ text: request.systemPrompt }] },
    contents: buildContents(request.history, request.message),
    generationConfig: {
      maxOutputTokens: config.maxOutputTokens,
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": config.apiKey,
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (error) {
    clearTimeout(timer);
    const aborted = error instanceof Error && error.name === "AbortError";
    return { ok: false, kind: aborted ? "timeout" : "network" };
  }
  clearTimeout(timer);

  if (response.status === 429) return { ok: false, kind: "quota" };
  if (response.status === 408 || response.status === 504) return { ok: false, kind: "timeout" };
  if (!response.ok) return { ok: false, kind: "server" };

  let payload: GeminiResponse;
  try {
    payload = (await response.json()) as GeminiResponse;
  } catch {
    return { ok: false, kind: "invalid" };
  }

  if (payload.error) {
    const status = String(payload.error.status ?? "").toUpperCase();
    if (status.includes("RESOURCE_EXHAUSTED") || payload.error.code === 429) {
      return { ok: false, kind: "quota" };
    }
    return { ok: false, kind: "server" };
  }

  if (payload.promptFeedback?.blockReason) {
    return { ok: false, kind: "invalid" };
  }

  const candidate = payload.candidates?.[0];
  const parts = candidate?.content?.parts ?? [];
  const text = parts
    .filter((part) => !part.thought && typeof part.text === "string")
    .map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!text) return { ok: false, kind: "invalid" };
  return { ok: true, text };
}
