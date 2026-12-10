/**
 * Media storage layer.
 *
 * Uses S3-compatible object storage when configured (see s3.ts); otherwise a
 * local-disk adapter rooted at MEDIA_STORAGE_DIR (default ./data/media). The
 * local directory is NOT assumed persistent; configure S3 (or a persistent
 * volume) for production.
 */
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { isS3Configured, s3Delete, s3Get, s3PublicUrl, s3Put } from "./s3";

export const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;

const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

const EXT_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
};

export function isAllowedImageMime(mime: string): boolean {
  return Object.prototype.hasOwnProperty.call(MIME_EXT, mime);
}

/**
 * True only when a durable media destination is configured: either S3 or an
 * explicit MEDIA_STORAGE_DIR. Setting MEDIA_STORAGE_DIR is the operator's
 * confirmation that the path is persistent.
 */
export function isMediaStorageConfigured(): boolean {
  return isS3Configured() || Boolean(process.env.MEDIA_STORAGE_DIR?.trim());
}

function baseDir(): string {
  return process.env.MEDIA_STORAGE_DIR?.trim() || path.join(process.cwd(), "data", "media");
}

function safeKey(key: string): string {
  const normalized = key.replace(/\\/g, "/");
  if (normalized.startsWith("/") || normalized.includes("..") || !/^[A-Za-z0-9/._-]+$/.test(normalized)) {
    throw new Error("Invalid storage key");
  }
  return normalized;
}

function makeKey(mime: string): string {
  const now = new Date();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  return `${year}/${month}/${randomUUID()}.${MIME_EXT[mime]}`;
}

export function mediaPublicUrl(key: string): string {
  return isS3Configured() ? s3PublicUrl(key) ?? `/api/media/file/${key}` : `/api/media/file/${key}`;
}

export interface SavedImage {
  key: string;
  url: string;
  size: number;
  mime: string;
}

export async function saveImage(buffer: Buffer, mime: string): Promise<SavedImage> {
  if (!isAllowedImageMime(mime)) throw new Error("UNSUPPORTED_TYPE");
  if (buffer.byteLength === 0) throw new Error("EMPTY_FILE");
  if (buffer.byteLength > MAX_UPLOAD_BYTES) throw new Error("TOO_LARGE");

  // Never silently write uploads to an ephemeral filesystem in production.
  if (process.env.NODE_ENV === "production" && !isMediaStorageConfigured()) {
    throw new Error("STORAGE_NOT_CONFIGURED");
  }

  const key = makeKey(mime);

  if (isS3Configured()) {
    const stored = await s3Put(key, buffer, mime);
    return { key, url: stored.url, size: buffer.byteLength, mime };
  }

  const full = path.join(baseDir(), key);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, buffer);
  return { key, url: mediaPublicUrl(key), size: buffer.byteLength, mime };
}

export async function readImage(key: string): Promise<{ buffer: Buffer; ext: string } | null> {
  let safe: string;
  try {
    safe = safeKey(key);
  } catch {
    return null;
  }

  if (process.env.NODE_ENV === "production" && !isMediaStorageConfigured()) {
    return null;
  }

  if (isS3Configured()) {
    const object = await s3Get(safe);
    if (!object) return null;
    const ext = Object.entries(EXT_MIME).find(([, value]) => value === object.contentType)?.[0] ?? path.extname(safe).slice(1).toLowerCase();
    return { buffer: object.buffer, ext };
  }

  const root = path.resolve(baseDir());
  const full = path.resolve(path.join(root, safe));
  if (!full.startsWith(root + path.sep)) return null;
  try {
    const buffer = await readFile(full);
    return { buffer, ext: path.extname(safe).slice(1).toLowerCase() };
  } catch {
    return null;
  }
}

export async function deleteImage(key: string): Promise<void> {
  let safe: string;
  try {
    safe = safeKey(key);
  } catch {
    return;
  }
  if (process.env.NODE_ENV === "production" && !isMediaStorageConfigured()) {
    return;
  }
  if (isS3Configured()) {
    try {
      await s3Delete(safe);
    } catch {
      // Ignore delete failures; the record can be removed regardless.
    }
    return;
  }
  try {
    await unlink(path.join(baseDir(), safe));
  } catch {
    // Already gone — treat as success.
  }
}

export function mimeForExt(ext: string): string {
  return EXT_MIME[ext.toLowerCase()] ?? "application/octet-stream";
}
