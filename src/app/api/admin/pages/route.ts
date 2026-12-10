import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { parsePagePayload } from "@/lib/admin/validation";
import { AdminConflictError, savePage } from "@/lib/admin/catalog-writes";
import { revalidateCatalog } from "@/lib/admin/revalidate";
import { getPagesForAdmin } from "@/lib/catalog/pages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const url = new URL(request.url);
  const page = Math.max(1, Number.parseInt(url.searchParams.get("page") ?? "1", 10) || 1);
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 100);
  const { items, total } = await getPagesForAdmin({ page, pageSize: 20, q });
  return json({ ok: true, items, total, page, pageSize: 20 });
}

export async function POST(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const raw = await readAdminJson(request);
  if (raw === null) return json({ ok: false, message: "Invalid request body." }, 400);

  const parsed = parsePagePayload(raw);
  if (!parsed.ok) return json({ ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors }, 400);

  try {
    const result = await savePage(parsed.data);
    revalidateCatalog(["/", "/sitemap.xml", `/pages/${result.slug}`]);
    return json({ ok: true, ...result }, 201);
  } catch (error) {
    if (error instanceof AdminConflictError) return json({ ok: false, message: error.message, errors: error.fields }, 409);
    console.error("[admin] page create failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save the page." }, 500);
  }
}
