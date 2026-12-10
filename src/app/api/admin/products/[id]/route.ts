import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parseProductPayload } from "@/lib/admin/validation";
import {
  AdminConflictError,
  deleteProduct,
  saveProduct,
  setProductFeatured,
  setProductStatus,
} from "@/lib/admin/catalog-writes";
import { catalogPaths, revalidateCatalog } from "@/lib/admin/revalidate";
import { getProductByIdForAdmin } from "@/lib/catalog/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const { id } = await context.params;
  const product = await getProductByIdForAdmin(id);
  if (!product) return json({ ok: false, message: "Product not found." }, 404);
  return json({ ok: true, product });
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
      if (action === "publish") await setProductStatus(id, "PUBLISHED");
      else if (action === "draft" || action === "unpublish") await setProductStatus(id, "DRAFT");
      else if (action === "archive") await setProductStatus(id, "ARCHIVED");
      else if (action === "feature") await setProductFeatured(id, true);
      else if (action === "unfeature") await setProductFeatured(id, false);
      else return json({ ok: false, message: "Unknown action." }, 400);

      revalidateCatalog(catalogPaths());
      return json({ ok: true });
    }

    const parsed = parseProductPayload(raw);
    if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);
    const result = await saveProduct(parsed.data, id);
    revalidateCatalog(catalogPaths(result.slug));
    return json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof AdminConflictError) {
      return json({ ok: false, message: error.message, errors: error.fields }, 409);
    }
    console.error("[admin] product update failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the product." }, 500);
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
    await deleteProduct(id);
    revalidateCatalog(catalogPaths());
    return json({ ok: true });
  } catch (error) {
    console.error("[admin] product delete failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not delete the product." }, 500);
  }
}
