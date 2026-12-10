import { NextResponse } from "next/server";
import { denyIfUnauthorized } from "@/lib/admin/guard";
import { readAdminJson } from "@/lib/admin/body";
import { revalidateCatalog } from "@/lib/admin/revalidate";
import { getPublicSettings, saveSettings } from "@/lib/catalog/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  return json({ ok: true, settings: await getPublicSettings() });
}

export async function PUT(request: Request) {
  const denied = denyIfUnauthorized(request);
  if (denied) return denied;
  const raw = await readAdminJson(request);
  if (raw === null) return json({ ok: false, message: "Invalid request body." }, 400);
  try {
    const settings = await saveSettings(raw);
    revalidateCatalog(["/", "/contact"]);
    return json({ ok: true, settings });
  } catch (error) {
    console.error("[admin] settings save failed", error instanceof Error ? error.name : "unknown");
    return json({ ok: false, message: "Could not save settings." }, 500);
  }
}
