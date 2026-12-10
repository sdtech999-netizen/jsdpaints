import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { reorderProducts } from "@/lib/admin/catalog-writes";
import { revalidateCatalog } from "@/lib/admin/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;

  const raw = await readAdminJson(request);
  const record = (raw ?? {}) as Record<string, unknown>;
  const ids = Array.isArray(record.ids) ? record.ids.filter((id): id is string => typeof id === "string") : null;
  if (!ids || !ids.length) return json({ ok: false, message: "Provide an ordered list of product ids." }, 400);

  try {
    await reorderProducts(ids);
    revalidateCatalog(["/", "/products"]);
    return json({ ok: true });
  } catch (error) {
    console.error("[admin] product reorder failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not reorder products." }, 500);
  }
}
