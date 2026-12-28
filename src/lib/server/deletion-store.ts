import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { DataDeletionInput } from "@/lib/deletion/schema";

export interface StoredDeletionRequest extends DataDeletionInput {
  id: string;
  receivedAt: string;
  ipHash: string;
  userAgent: string;
  status: "new";
}

export class DeletionStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeletionStorageError";
  }
}

function deletionStorageDir(): string | null {
  const configured = process.env.DELETION_STORAGE_DIR?.trim();
  if (configured === "off") return null;
  if (configured) return configured;

  const leadDir = process.env.LEAD_STORAGE_DIR?.trim();
  if (leadDir && leadDir !== "off") {
    return path.join(path.dirname(leadDir), "deletion-requests");
  }

  return path.join(process.cwd(), "data", "deletion-requests");
}

function requestsFile(dir: string) {
  return path.join(dir, "deletion-requests.jsonl");
}

export function deletionStorageStatus() {
  return {
    file: deletionStorageDir() !== null,
  };
}

export async function saveDeletionRequest(
  request: DataDeletionInput,
  context: { ipHash: string; userAgent: string },
): Promise<StoredDeletionRequest> {
  const record: StoredDeletionRequest = {
    ...request,
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    ipHash: context.ipHash,
    userAgent: context.userAgent.slice(0, 200),
    status: "new",
  };

  const dir = deletionStorageDir();
  if (!dir) {
    throw new DeletionStorageError("Deletion request storage is disabled.");
  }

  try {
    await mkdir(dir, { recursive: true });
    await appendFile(requestsFile(dir), `${JSON.stringify(record)}\n`, { encoding: "utf8", mode: 0o600 });
  } catch {
    throw new DeletionStorageError("Could not store deletion request.");
  }

  return record;
}

export async function listDeletionRequests(limit = 500): Promise<StoredDeletionRequest[]> {
  const dir = deletionStorageDir();
  if (!dir) return [];

  let raw: string;
  try {
    raw = await readFile(requestsFile(dir), "utf8");
  } catch {
    return [];
  }

  const requests: StoredDeletionRequest[] = [];
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    try {
      requests.push(JSON.parse(line) as StoredDeletionRequest);
    } catch {
      // Skip malformed lines rather than failing the admin view.
    }
  }
  return requests.reverse().slice(0, limit);
}
