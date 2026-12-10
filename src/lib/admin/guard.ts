/** Admin request/page guards. Reuses the existing HMAC session cookie. */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";
import { isSameOrigin } from "@/lib/server/request";

function readCookie(cookieHeader: string | null | undefined, name: string): string | undefined {
  return cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export function isAdminRequest(request: Request): boolean {
  return verifySessionToken(readCookie(request.headers.get("cookie"), ADMIN_COOKIE));
}

/** Returns a Response to short-circuit the route, or null when authorised. */
export function denyIfUnauthorized(request: Request): Response | null {
  if (!isSameOrigin(request)) {
    return new Response("Request rejected.", { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  if (!isAdminRequest(request)) {
    return new Response("Unauthorised", { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  return null;
}

/** For server components under /admin: redirect to the login page when signed out. */
export async function requireAdminPage(): Promise<void> {
  const jar = await cookies();
  if (!verifySessionToken(jar.get(ADMIN_COOKIE)?.value)) {
    redirect("/admin");
  }
}
