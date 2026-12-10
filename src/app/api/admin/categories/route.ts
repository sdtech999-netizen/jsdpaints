import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parseCategoryPayload } from "@/lib/admin/validation";
import { AdminConflictError, saveCategory } from "@/lib/admin/catalog-writes";
import { catalogPaths, revalidateCatalog } from "@/lib/admin/revalidate";
import { getAllCategories } from "@/lib/catalog/categories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const categories = await getAllCategories();
  return json({ ok: true, categories });
}

export async function POST(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;

  const raw = await readAdminJson(request);
  if (raw === null) return json({ ok: false, message: "Invalid request body." }, 400);

  const parsed = parseCategoryPayload(raw);
  if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);

  try {
    const result = await saveCategory(parsed.data);
    revalidateCatalog(catalogPaths(undefined, result.slug));
    return json({ ok: true, ...result }, 201);
  } catch (error) {
    if (error instanceof AdminConflictError) {
      return json({ ok: false, message: error.message, errors: error.fields }, 409);
    }
    console.error("[admin] category create failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the category." }, 500);
  }
}
