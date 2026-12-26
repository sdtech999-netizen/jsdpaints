/**
 * Shared usage budget for both the corporate website and the online store.
 *
 * Both sites call the same Next.js API route, so they share this limiter and
 * the Gemini daily budget. State is kept in memory and mirrored to a small
 * JSON file (no database) so restarts/cold starts keep recent usage. If the
 * file is not writable (read-only hosting), in-memory limits still apply.
 */
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { getAiConfig } from "./config";

interface VisitorUsage {
  day: string;
  dailyAi: number;
  recent: number[];
  updatedAt: number;
}

interface UsageState {
  day: string;
  globalAi: number;
  cooldownUntil: number;
  cooldownReason: string;
  visitors: Record<string, VisitorUsage>;
}

let state: UsageState | null = null;
let writeQueue: Promise<void> = Promise.resolve();
let statePathResolved: string | null = null;

function quotaDay(now: number): string {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Los_Angeles",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(now));
  } catch {
    return new Date(now).toISOString().slice(0, 10);
  }
}

function freshState(now: number): UsageState {
  return {
    day: quotaDay(now),
    globalAi: 0,
    cooldownUntil: 0,
    cooldownReason: "",
    visitors: {},
  };
}

function statePath(): string {
  if (statePathResolved) return statePathResolved;
  const configured = getAiConfig().usageStateFile;
  statePathResolved = configured || path.join(os.tmpdir(), "jsd-paints-ai-usage.json");
  return statePathResolved;
}

async function persist(current: UsageState): Promise<void> {
  try {
    const file = statePath();
    await fs.mkdir(path.dirname(file), { recursive: true });
    const temp = `${file}.${process.pid}.tmp`;
    await fs.writeFile(temp, JSON.stringify(current), "utf8");
    await fs.rename(temp, file).catch(async () => {
      await fs.writeFile(file, JSON.stringify(current), "utf8");
      await fs.rm(temp, { force: true });
    });
  } catch {
    // Keep working from memory if the filesystem is read-only.
  }
}

async function loadState(now: number): Promise<UsageState> {
  if (state) return state;
  try {
    const raw = await fs.readFile(statePath(), "utf8");
    const parsed = JSON.parse(raw) as Partial<UsageState>;
    if (parsed && typeof parsed === "object") {
      state = {
        day: typeof parsed.day === "string" ? parsed.day : quotaDay(now),
        globalAi: Number.isFinite(parsed.globalAi) ? Number(parsed.globalAi) : 0,
        cooldownUntil: Number.isFinite(parsed.cooldownUntil) ? Number(parsed.cooldownUntil) : 0,
        cooldownReason: typeof parsed.cooldownReason === "string" ? parsed.cooldownReason : "",
        visitors:
          parsed.visitors && typeof parsed.visitors === "object"
            ? (parsed.visitors as Record<string, VisitorUsage>)
            : {},
      };
      return state;
    }
  } catch {
    // No state file yet; start fresh.
  }
  state = freshState(now);
  return state;
}

function rollDay(current: UsageState, now: number): boolean {
  const today = quotaDay(now);
  if (current.day === today) return false;
  current.day = today;
  current.globalAi = 0;
  current.cooldownUntil = 0;
  current.cooldownReason = "";
  for (const visitor of Object.values(current.visitors)) {
    visitor.dailyAi = 0;
    visitor.recent = [];
    visitor.day = today;
  }
  return true;
}

function pruneVisitors(current: UsageState, now: number) {
  const keys = Object.keys(current.visitors);
  if (keys.length <= 5000) return;
  keys
    .sort((a, b) => (current.visitors[a]?.updatedAt ?? 0) - (current.visitors[b]?.updatedAt ?? 0))
    .slice(0, keys.length - 4000)
    .forEach((key) => delete current.visitors[key]);
  void now;
}

function withState<T>(fn: (current: UsageState, now: number) => Promise<{ result: T; dirty: boolean }>): Promise<T> {
  const task = writeQueue.then(async () => {
    const now = Date.now();
    const current = await loadState(now);
    const rolled = rollDay(current, now);
    const { result, dirty } = await fn(current, now);
    if (rolled || dirty) {
      await persist(current);
    }
    return result;
  });
  writeQueue = task.then(
    () => undefined,
    () => undefined,
  );
  return task;
}

export interface MinuteLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export async function consumeMinuteLimit(visitorKey: string): Promise<MinuteLimitResult> {
  const config = getAiConfig();
  const windowMs = 60_000;
  return withState<MinuteLimitResult>(async (current, now) => {
    const visitor = current.visitors[visitorKey] ?? {
      day: current.day,
      dailyAi: 0,
      recent: [],
      updatedAt: now,
    };
    if (visitor.day !== current.day) {
      visitor.day = current.day;
      visitor.dailyAi = 0;
      visitor.recent = [];
    }
    visitor.recent = visitor.recent.filter((timestamp) => now - timestamp < windowMs);
    if (visitor.recent.length >= config.ratePerMinute) {
      const oldest = Math.min(...visitor.recent);
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      current.visitors[visitorKey] = visitor;
      visitor.updatedAt = now;
      return { result: { allowed: false, retryAfterSeconds }, dirty: false };
    }
    visitor.recent.push(now);
    visitor.updatedAt = now;
    current.visitors[visitorKey] = visitor;
    pruneVisitors(current, now);
    return { result: { allowed: true, retryAfterSeconds: 0 }, dirty: true };
  });
}

export type AiReservation =
  | { allowed: true }
  | {
      allowed: false;
      reason: "cooldown" | "visitor_daily" | "global_budget";
      retryAfterSeconds: number;
    };

export async function reserveAiCall(visitorKey: string): Promise<AiReservation> {
  const config = getAiConfig();
  return withState<AiReservation>(async (current, now) => {
    if (current.cooldownUntil > now) {
      return {
        result: {
          allowed: false,
          reason: "cooldown",
          retryAfterSeconds: Math.max(1, Math.ceil((current.cooldownUntil - now) / 1000)),
        },
        dirty: false,
      };
    }

    const visitor = current.visitors[visitorKey] ?? {
      day: current.day,
      dailyAi: 0,
      recent: [],
      updatedAt: now,
    };
    if (visitor.day !== current.day) {
      visitor.day = current.day;
      visitor.dailyAi = 0;
      visitor.recent = [];
    }
    if (visitor.dailyAi >= config.dailyPerVisitor) {
      current.visitors[visitorKey] = visitor;
      return {
        result: {
          allowed: false,
          reason: "visitor_daily",
          retryAfterSeconds: secondsUntilQuotaReset(now),
        },
        dirty: true,
      };
    }
    if (current.globalAi >= config.globalDailyLimit) {
      current.visitors[visitorKey] = visitor;
      return {
        result: {
          allowed: false,
          reason: "global_budget",
          retryAfterSeconds: secondsUntilQuotaReset(now),
        },
        dirty: true,
      };
    }

    current.globalAi += 1;
    visitor.dailyAi += 1;
    visitor.updatedAt = now;
    current.visitors[visitorKey] = visitor;
    pruneVisitors(current, now);
    return { result: { allowed: true }, dirty: true };
  });
}

export async function recordGeminiFailure(kind: "quota" | "timeout" | "network" | "server" | "invalid"): Promise<void> {
  const config = getAiConfig();
  const cooldownSeconds =
    kind === "quota" ? config.quotaCooldownSeconds : config.failureCooldownSeconds;
  if (cooldownSeconds <= 0) return;
  await withState(async (current, now) => {
    const nextUntil = now + cooldownSeconds * 1000;
    if (nextUntil > current.cooldownUntil) {
      current.cooldownUntil = nextUntil;
      current.cooldownReason = kind;
    }
    return { result: undefined, dirty: true };
  });
}

function secondsUntilQuotaReset(now: number): number {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const parts = formatter.formatToParts(new Date(now));
    const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    const secondsToday = get("hour") * 3600 + get("minute") * 60 + get("second");
    return Math.max(60, 86400 - secondsToday);
  } catch {
    return 3600;
  }
}
