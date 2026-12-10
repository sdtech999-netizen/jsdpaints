import { NextResponse } from "next/server";
import { ADMIN_COOKIE, sessionCookieOptions } from "@/lib/server/admin-auth";
import { isSameOrigin } from "@/lib/server/request";
import { adminRedirect } from "@/lib/server/admin-redirect";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return new NextResponse("Request rejected.", { status: 403 });
  }
  const response = adminRedirect("/admin");
  response.cookies.set(ADMIN_COOKIE, "", sessionCookieOptions(0));
  response.headers.set("Cache-Control", "no-store");
  return response;
}
