import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Container } from "@/components/ui/Container";
import { ADMIN_COOKIE, isAdminConfigured, verifySessionToken } from "@/lib/server/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

const errorMessages: Record<string, string> = {
  invalid: "That password is not correct.",
  limit: "Too many sign-in attempts. Please wait 15 minutes and try again.",
  config: "Admin access is not configured. Set ADMIN_PASSWORD on the server.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const jar = await cookies();
  if (verifySessionToken(jar.get(ADMIN_COOKIE)?.value)) {
    redirect("/admin/dashboard");
  }

  const { error } = await searchParams;
  const message = error ? errorMessages[error] : undefined;
  const configured = isAdminConfigured();

  return (
    <section className="bg-cloud">
      <Container className="flex min-h-[60vh] items-center justify-center py-16">
        <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-7 shadow-soft">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Staff only</p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-ink">Admin dashboard</h1>
          <p className="mt-2 text-sm text-ink-soft">Sign in to manage products, content and enquiries.</p>

          {message ? (
            <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {message}
            </p>
          ) : null}

          {configured ? (
            <form method="post" action="/api/admin/login" className="mt-5 space-y-3">
              <label htmlFor="admin-password" className="block text-xs font-semibold text-ink-soft">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              />
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Sign in
              </button>
            </form>
          ) : (
            <p className="mt-5 text-sm text-ink-soft">
              The admin area is disabled until ADMIN_PASSWORD is configured.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
