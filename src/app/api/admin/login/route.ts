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
import { adminRedirect } from "@/lib/server/admin-redirect";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return new NextResponse("Request rejected.", { status: 403 });
  }
  if (!isAdminConfigured()) {
    return adminRedirect("/admin?error=config");
  }

  const ip = getClientIp(request);
  const limit = consumeRateLimit(`admin-login:${ip}`, { limit: 5, windowMs: 15 * 60 * 1000 });
  if (!limit.allowed) {
    return adminRedirect("/admin?error=limit");
  }

  const form = await request.formData().catch(() => null);
  const password = typeof form?.get("password") === "string" ? (form?.get("password") as string) : "";
  if (!password || !passwordMatches(password)) {
    return adminRedirect("/admin?error=invalid");
  }

  const session = createSessionToken();
  const response = adminRedirect("/admin/dashboard");
  response.cookies.set(ADMIN_COOKIE, session.token, sessionCookieOptions(session.maxAgeSeconds));
  response.headers.set("Cache-Control", "no-store");
  return response;
}
