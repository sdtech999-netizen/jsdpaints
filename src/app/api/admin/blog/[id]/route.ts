import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parseBlogPayload } from "@/lib/admin/validation";
import { AdminConflictError, deleteBlogPost, saveBlogPost, setBlogStatus } from "@/lib/admin/catalog-writes";
import { revalidateCatalog } from "@/lib/admin/revalidate";
import { getPostForAdmin } from "@/lib/catalog/blog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;
  const post = await getPostForAdmin(id);
  if (!post) return json({ ok: false, message: "Post not found." }, 404);
  return json({ ok: true, post });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;

  const raw = await readAdminJson(request);
  if (raw === null) return json({ ok: false, message: "Invalid request body." }, 400);
  const record = raw as Record<string, unknown>;

  try {
    if (typeof record.action === "string") {
      const action = record.action;
      if (action === "publish") await setBlogStatus(id, "PUBLISHED");
      else if (action === "draft" || action === "unpublish") await setBlogStatus(id, "DRAFT");
      else if (action === "archive") await setBlogStatus(id, "ARCHIVED");
      else return json({ ok: false, message: "Unknown action." }, 400);
      revalidateCatalog(["/", "/blog", "/sitemap.xml"]);
      return json({ ok: true });
    }

    const parsed = parseBlogPayload(raw);
    if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);
    const result = await saveBlogPost(parsed.data, id);
    revalidateCatalog(["/", "/blog", "/sitemap.xml", `/blog/${result.slug}`]);
    return json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof AdminConflictError) return json({ ok: false, message: error.message, errors: error.fields }, 409);
    console.error("[admin] blog update failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the post." }, 500);
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;
  const raw = await readAdminJson(request);
  const record = (raw ?? {}) as Record<string, unknown>;
  if (record.confirm !== true) return json({ ok: false, message: "Deletion requires explicit confirmation." }, 400);

  try {
    await deleteBlogPost(id);
    revalidateCatalog(["/", "/blog", "/sitemap.xml"]);
    return json({ ok: true });
  } catch (error) {
    console.error("[admin] blog delete failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not delete the post." }, 500);
  }
}
