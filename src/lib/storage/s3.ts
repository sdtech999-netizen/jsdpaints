/**
 * S3-compatible object storage adapter (AWS Signature V4 over fetch).
 *
 * Enable by setting the environment variables below; when they are present the
 * media layer uses S3 instead of the local filesystem:
 *   S3_ENDPOINT            e.g. https://<account>.r2.cloudflarestorage.com
 *   S3_REGION              e.g. auto (R2) or eu-west-1
 *   S3_BUCKET              bucket name
 *   S3_ACCESS_KEY_ID
 *   S3_SECRET_ACCESS_KEY
 *   S3_PUBLIC_BASE_URL     public base for stored objects (CDN/bucket domain)
 *   S3_FORCE_PATH_STYLE    "true" for path-style (many S3-compatible services)
 *
 * This adapter has not been exercised against a live bucket in this project
 * (no credentials were available), so production uploads are NOT verified.
 */
import { createHash, createHmac } from "node:crypto";

interface S3Config {
  endpoint: string;
  region: string;
  bucket: string;
  accessKey: string;
  secretKey: string;
  publicBase: string;
  forcePathStyle: boolean;
}

function config(): S3Config | null {
  const endpoint = process.env.S3_ENDPOINT?.trim();
  const region = process.env.S3_REGION?.trim();
  const bucket = process.env.S3_BUCKET?.trim();
  const accessKey = process.env.S3_ACCESS_KEY_ID?.trim();
  const secretKey = process.env.S3_SECRET_ACCESS_KEY?.trim();
  const publicBase = process.env.S3_PUBLIC_BASE_URL?.trim();
  if (!endpoint || !region || !bucket || !accessKey || !secretKey || !publicBase) return null;
  return {
    endpoint,
    region,
    bucket,
    accessKey,
    secretKey,
    publicBase,
    forcePathStyle: (process.env.S3_FORCE_PATH_STYLE ?? "true").toLowerCase() === "true",
  };
}

export function isS3Configured(): boolean {
  return config() !== null;
}

function sha256hex(data: Buffer | string): string {
  return createHash("sha256").update(data).digest("hex");
}

function hmac(key: Buffer | string, data: string): Buffer {
  return createHmac("sha256", key).update(data).digest();
}

function objectUrl(cfg: S3Config, key: string): string {
  const base = cfg.endpoint.replace(/\/$/, "");
  if (cfg.forcePathStyle) return `${base}/${cfg.bucket}/${key}`;
  const url = new URL(base);
  return `${url.protocol}//${cfg.bucket}.${url.host}/${key}`;
}

export function s3PublicUrl(key: string): string | null {
  const cfg = config();
  return cfg ? `${cfg.publicBase.replace(/\/$/, "")}/${key}` : null;
}

async function signedRequest(cfg: S3Config, method: string, key: string, body?: Buffer, contentType?: string): Promise<Response> {
  const url = new URL(objectUrl(cfg, key));
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256hex(body ?? Buffer.alloc(0));

  const canonicalHeaders =
    (contentType ? `content-type:${contentType}\n` : "") +
    `host:${url.host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = (contentType ? "content-type;" : "") + "host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [method, url.pathname, url.searchParams.toString(), canonicalHeaders, signedHeaders, payloadHash].join("\n");
  const scope = `${dateStamp}/${cfg.region}/s3/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256hex(canonicalRequest)].join("\n");

  const kDate = hmac(`AWS4${cfg.secretKey}`, dateStamp);
  const kRegion = hmac(kDate, cfg.region);
  const kService = hmac(kRegion, "s3");
  const kSigning = hmac(kService, "aws4_request");
  const signature = createHmac("sha256", kSigning).update(stringToSign).digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${cfg.accessKey}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
  const headers: Record<string, string> = {
    Host: url.host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
    Authorization: authorization,
  };
  if (contentType) headers["Content-Type"] = contentType;

  return fetch(url, { method, headers, body: body ?? undefined });
}

export async function s3Put(key: string, body: Buffer, contentType: string): Promise<{ key: string; url: string }> {
  const cfg = config();
  if (!cfg) throw new Error("S3_NOT_CONFIGURED");
  const response = await signedRequest(cfg, "PUT", key, body, contentType);
  if (!response.ok) throw new Error(`S3_PUT_FAILED_${response.status}`);
  return { key, url: `${cfg.publicBase.replace(/\/$/, "")}/${key}` };
}

export async function s3Get(key: string): Promise<{ buffer: Buffer; contentType: string } | null> {
  const cfg = config();
  if (!cfg) return null;
  const response = await signedRequest(cfg, "GET", key);
  if (!response.ok) return null;
  return { buffer: Buffer.from(await response.arrayBuffer()), contentType: response.headers.get("content-type") ?? "application/octet-stream" };
}

export async function s3Delete(key: string): Promise<void> {
  const cfg = config();
  if (!cfg) return;
  await signedRequest(cfg, "DELETE", key);
}
