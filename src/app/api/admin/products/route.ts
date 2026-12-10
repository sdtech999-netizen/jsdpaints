import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parseProductPayload } from "@/lib/admin/validation";
import { AdminConflictError, saveProduct } from "@/lib/admin/catalog-writes";
import { catalogPaths, revalidateCatalog } from "@/lib/admin/revalidate";
import { getAllProducts } from "@/lib/catalog/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const rows = await getAllProducts();
  return json({ ok: true, products: rows });
}

export async function POST(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;

  const raw = await readAdminJson(request);
  if (raw === null) return json({ ok: false, message: "Invalid request body." }, 400);

  const parsed = parseProductPayload(raw);
  if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);

  try {
    const result = await saveProduct(parsed.data);
    revalidateCatalog(catalogPaths(result.slug));
    return json({ ok: true, ...result }, 201);
  } catch (error) {
    if (error instanceof AdminConflictError) {
      return json({ ok: false, message: error.message, errors: error.fields }, 409);
    }
    console.error("[admin] product create failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the product." }, 500);
  }
}
