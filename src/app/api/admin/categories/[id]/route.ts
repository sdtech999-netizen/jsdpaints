import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parseCategoryPayload } from "@/lib/admin/validation";
import { AdminConflictError, deleteCategory, saveCategory, setCategoryStatus } from "@/lib/admin/catalog-writes";
import { catalogPaths, revalidateCatalog } from "@/lib/admin/revalidate";
import { getCategoryByIdForAdmin } from "@/lib/catalog/categories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;
  const category = await getCategoryByIdForAdmin(id);
  if (!category) return json({ ok: false, message: "Category not found." }, 404);
  return json({ ok: true, category });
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
      if (action === "publish") await setCategoryStatus(id, "PUBLISHED");
      else if (action === "draft" || action === "unpublish") await setCategoryStatus(id, "DRAFT");
      else if (action === "archive") await setCategoryStatus(id, "ARCHIVED");
      else return json({ ok: false, message: "Unknown action." }, 400);

      revalidateCatalog(catalogPaths());
      return json({ ok: true });
    }

    const parsed = parseCategoryPayload(raw);
    if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);
    const result = await saveCategory(parsed.data, id);
    revalidateCatalog(catalogPaths(undefined, result.slug));
    return json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof AdminConflictError) {
      return json({ ok: false, message: error.message, errors: error.fields }, 409);
    }
    console.error("[admin] category update failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the category." }, 500);
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;

  const raw = await readAdminJson(request);
  const record = (raw ?? {}) as Record<string, unknown>;
  if (record.confirm !== true) {
    return json({ ok: false, message: "Deletion requires explicit confirmation." }, 400);
  }

  try {
    await deleteCategory(id);
    revalidateCatalog(catalogPaths());
    return json({ ok: true });
  } catch (error) {
    if (error instanceof AdminConflictError) {
      return json({ ok: false, message: error.message }, 409);
    }
    console.error("[admin] category delete failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not delete the category." }, 500);
  }
}
