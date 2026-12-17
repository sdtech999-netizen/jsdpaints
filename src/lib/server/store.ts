import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { createHmac, randomUUID } from "node:crypto";
import type { NormalizedLead } from "@/lib/leads/schema";

/**
 * Lead storage.
 *
 * Two optional destinations, configured by environment variables:
 *
 * - LEAD_STORAGE_DIR: directory for an append-only JSON Lines file
 *   (default ./data/leads). Set to "off" to disable. Works on a server or
 *   container with a persistent disk. Serverless platforms usually have a
 *   read-only or ephemeral filesystem, so use a webhook there.
 * - LEAD_WEBHOOK_URL: HTTPS endpoint that receives each lead as JSON (a CRM,
 *   Google Apps Script, Zapier/Make, or your own API). LEAD_WEBHOOK_SECRET is
 *   sent as an HMAC-SHA256 signature by default; set LEAD_WEBHOOK_HMAC_ENABLED=false
 *   only for a legacy endpoint that needs a static X-Webhook-Secret header.
 *
 * A lead counts as stored only when at least one destination confirms the write.
 * If none does, saveLead throws and the API tells the visitor to use WhatsApp
 * or phone, so no enquiry is silently lost.
 */

export interface StoredLead extends NormalizedLead {
  id: string;
  receivedAt: string;
  productName: string;
  planName: string;
  ipHash: string;
  userAgent: string;
  status: "new";
  source: string;
}

export class LeadStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LeadStorageError";
  }
}

function fileStorageDir(): string | null {
  const configured = process.env.LEAD_STORAGE_DIR?.trim();
  if (configured === "off") return null;
  return configured || path.join(process.cwd(), "data", "leads");
}

function leadsFile(dir: string) {
  return path.join(dir, "leads.jsonl");
}

export function storageStatus() {
  return {
    file: fileStorageDir() !== null,
    webhook: Boolean(process.env.LEAD_WEBHOOK_URL?.trim()),
  };
}

async function writeToFile(lead: StoredLead): Promise<boolean> {
  const dir = fileStorageDir();
  if (!dir) return false;
  try {
    await mkdir(dir, { recursive: true });
    await appendFile(leadsFile(dir), `${JSON.stringify(lead)}\n`, { encoding: "utf8", mode: 0o600 });
    return true;
  } catch (error) {
    console.error("[leads] file storage failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
}

export function buildWebhookHeaders(
  body: string,
  timestampSeconds = Math.floor(Date.now() / 1000),
): Record<string, string> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = process.env.LEAD_WEBHOOK_SECRET?.trim();
  const hmacSetting = process.env.LEAD_WEBHOOK_HMAC_ENABLED?.trim().toLowerCase();
  const hmacEnabled = !["0", "false", "off", "no"].includes(hmacSetting ?? "");
  if (secret && hmacEnabled) {
    const timestamp = String(timestampSeconds);
    const signature = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
    headers["X-JSD-Timestamp"] = timestamp;
    headers["X-JSD-Signature"] = `sha256=${signature}`;
  } else if (secret) {
    headers["X-Webhook-Secret"] = secret;
  }
  return headers;
}

async function postToWebhook(lead: StoredLead): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!url) return false;
  try {
    const body = JSON.stringify(lead);
    const headers = buildWebhookHeaders(body);
    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("[leads] webhook rejected lead with status", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[leads] webhook request failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
}

export async function saveLead(
  lead: NormalizedLead,
  context: { productName: string; planName: string; ipHash: string; userAgent: string },
): Promise<StoredLead> {
  const record: StoredLead = {
    ...lead,
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    productName: context.productName,
    planName: context.planName,
    ipHash: context.ipHash,
    userAgent: context.userAgent.slice(0, 200),
    status: "new",
    source: lead.attribution.utm_source || lead.attribution.referrer || "direct",
  };

  const [fileOk, webhookOk] = await Promise.all([writeToFile(record), postToWebhook(record)]);
  if (!fileOk && !webhookOk) {
    throw new LeadStorageError("No lead destination accepted the enquiry.");
  }
  return record;
}

/** Newest-first list of leads from the file store. Returns [] if file storage is off or empty. */
export async function listLeads(limit = 500): Promise<StoredLead[]> {
  const dir = fileStorageDir();
  if (!dir) return [];
  let raw: string;
  try {
    raw = await readFile(leadsFile(dir), "utf8");
  } catch {
    return [];
  }
  const leads: StoredLead[] = [];
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    try {
      leads.push(JSON.parse(line) as StoredLead);
    } catch {
      // Skip malformed lines rather than failing the whole admin view.
    }
  }
  return leads.reverse().slice(0, limit);
}
