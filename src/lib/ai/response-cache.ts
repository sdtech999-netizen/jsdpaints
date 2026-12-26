/**
 * Small in-memory TTL cache for non-personal FAQ/AI answers. Keeps repeat
 * common questions from spending Gemini quota. Never stores personal data.
 */
import { getAiConfig } from "./config";

interface CacheEntry {
  value: string;
  expiresAt: number;
}

const MAX_ENTRIES = 200;
const cache = new Map<string, CacheEntry>();

function normalizeQuestion(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
}

export function cacheKey(parts: Array<string | undefined>): string {
  return parts.map((part) => normalizeQuestion(part ?? "")).join("|");
}

export function getCachedAnswer(key: string): string | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

export function setCachedAnswer(key: string, value: string): void {
  const ttlSeconds = getAiConfig().cacheTtlSeconds;
  if (ttlSeconds <= 0) return;
  if (cache.size >= MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
  cache.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
}
