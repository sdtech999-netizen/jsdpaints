import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";
import { AdminNav } from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const authed = verifySessionToken(jar.get(ADMIN_COOKIE)?.value);

  if (!authed) {
    return <>{children}</>;
  }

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
