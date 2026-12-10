import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { prisma } from "@/lib/server/prisma";
import { MAX_UPLOAD_BYTES, isAllowedImageMime, saveImage } from "@/lib/storage/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return json({ ok: true, assets });
}

export async function POST(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, message: "Invalid upload." }, 400);
  }

  const file = form.get("file");
  const altValue = form.get("alt");
  const alt = typeof altValue === "string" ? altValue.trim().slice(0, 200) || null : null;

  if (!(file instanceof File)) return json({ ok: false, message: "No file was uploaded." }, 400);
  if (!isAllowedImageMime(file.type)) {
    return json({ ok: false, message: "Unsupported image type. Use JPG, PNG, WebP, AVIF or GIF." }, 415);
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return json({ ok: false, message: "Image is too large (maximum 6 MB)." }, 413);
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const saved = await saveImage(buffer, file.type);
    const asset = await prisma.mediaAsset.create({
      data: {
        url: saved.url,
        storageKey: saved.key,
        mime: saved.mime,
        sizeBytes: saved.size,
        alt,
      },
    });
    return json({ ok: true, asset }, 201);
  } catch (error) {
    if (error instanceof Error && error.message === "STORAGE_NOT_CONFIGURED") {
      return json(
        { ok: false, message: "Media storage is not configured on this server. Uploads are disabled." },
        503,
      );
    }
    console.error("[admin] media upload failed", error instanceof Error ? error.message : "unknown");
    return json({ ok: false, message: "Could not store the image." }, 500);
  }
}
