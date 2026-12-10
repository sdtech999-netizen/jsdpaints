import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parsePagePayload } from "@/lib/admin/validation";
import { AdminConflictError, deletePage, savePage, setPageStatus } from "@/lib/admin/catalog-writes";
import { revalidateCatalog } from "@/lib/admin/revalidate";
import { getPageForAdmin } from "@/lib/catalog/pages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;
  const page = await getPageForAdmin(id);
  if (!page) return json({ ok: false, message: "Page not found." }, 404);
  return json({ ok: true, page });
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
      if (action === "publish") await setPageStatus(id, "PUBLISHED");
      else if (action === "draft" || action === "unpublish") await setPageStatus(id, "DRAFT");
      else if (action === "archive") await setPageStatus(id, "ARCHIVED");
      else return json({ ok: false, message: "Unknown action." }, 400);
      revalidateCatalog(["/", "/sitemap.xml"]);
      return json({ ok: true });
    }

    const parsed = parsePagePayload(raw);
    if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);
    const result = await savePage(parsed.data, id);
    revalidateCatalog(["/", "/sitemap.xml", `/pages/${result.slug}`]);
    return json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof AdminConflictError) return json({ ok: false, message: error.message, errors: error.fields }, 409);
    console.error("[admin] page update failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the page." }, 500);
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
    await deletePage(id);
    revalidateCatalog(["/", "/sitemap.xml"]);
    return json({ ok: true });
  } catch (error) {
    console.error("[admin] page delete failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not delete the page." }, 500);
  }
}
