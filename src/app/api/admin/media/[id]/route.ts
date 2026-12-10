import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { prisma } from "@/lib/server/prisma";
import { deleteImage } from "@/lib/storage/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;

  const { id } = await context.params;
  const asset = await prisma.mediaAsset.findUnique({ where: { id } });
  if (!asset) return json({ ok: false, message: "Media not found." }, 404);

  const [productImages, categories, blogPosts, pages] = await Promise.all([
    prisma.productImage.count({ where: { url: asset.url } }),
    prisma.category.count({ where: { imageUrl: asset.url } }),
    prisma.blogPost.count({ where: { coverImageUrl: asset.url } }),
    prisma.page.findMany({ select: { blocks: true } }),
  ]);
  const pageReferences = pages.filter((page) => JSON.stringify(page.blocks).includes(asset.url)).length;
  const references = productImages + categories + blogPosts + pageReferences;
  if (references > 0) {
    return json({ ok: false, message: "This image is still used by content and cannot be deleted." }, 409);
  }

  await prisma.mediaAsset.delete({ where: { id } });
  if (asset.storageKey) await deleteImage(asset.storageKey);
  return json({ ok: true });
}
