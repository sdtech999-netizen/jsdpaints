import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";
import { isDatabaseReachable } from "@/lib/server/db-health";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cloud">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6">
        <aside className="lg:sticky lg:top-6 lg:w-60 lg:shrink-0 lg:self-start">
          <div className="rounded-3xl border border-line bg-white p-4 shadow-sm">
            <Link href="/admin/dashboard" className="block text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">
              JSD CMS
            </Link>
            <div className="mt-3">
              <AdminNav />
            </div>
          </div>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

function DatabaseUnavailable() {
  return (
    <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-700">Database</p>
      <h1 className="mt-2 font-display text-2xl font-extrabold text-ink">Database unavailable</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        The admin can&apos;t load content because the MySQL database is unreachable or the credentials are invalid.
        Check <code className="rounded bg-white px-1 py-0.5 text-[12px]">DATABASE_URL</code> and the database
        user/privileges, then retry.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/admin/dashboard" className="inline-flex h-10 items-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white">
          Retry
        </Link>
        <form method="post" action="/api/admin/logout">
          <button type="submit" className="inline-flex h-10 items-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const authed = verifySessionToken(jar.get(ADMIN_COOKIE)?.value);

  if (!authed) {
    return <>{children}</>;
  }

  const dbReachable = await isDatabaseReachable();
  if (!dbReachable) {
    return (
      <AdminShell>
        <DatabaseUnavailable />
      </AdminShell>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
