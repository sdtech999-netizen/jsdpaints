import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createSessionToken,
  isAdminConfigured,
  passwordMatches,
  sessionCookieOptions,
} from "@/lib/server/admin-auth";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { getClientIp, isSameOrigin } from "@/lib/server/request";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function redirectTo(request: Request, path: string, status = 303) {
  return NextResponse.redirect(new URL(path, request.url), status);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return new NextResponse("Request rejected.", { status: 403 });
  }
  if (!isAdminConfigured()) {
    return redirectTo(request, "/admin?error=config");
  }

  const ip = getClientIp(request);
  const limit = consumeRateLimit(`admin-login:${ip}`, { limit: 5, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return redirectTo(request, "/admin?error=limit");
  }

  const form = await request.formData().catch(() => null);
  const password = typeof form?.get("password") === "string" ? (form?.get("password") as string) : "";
  if (!password || !passwordMatches(password)) {
    return redirectTo(request, "/admin?error=invalid");
  }

  const session = createSessionToken();
  const response = redirectTo(request, "/admin/dashboard");
  response.cookies.set(ADMIN_COOKIE, session.token, sessionCookieOptions(session.maxAgeSeconds));
  response.headers.set("Cache-Control", "no-store");
  return response;
}
