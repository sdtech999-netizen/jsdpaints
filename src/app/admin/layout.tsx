import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/server/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const authed = verifySessionToken(jar.get(ADMIN_COOKIE)?.value);

  if (!authed) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-cloud">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-6">
        <aside className="lg:w-60 lg:shrink-0">
          <div className="rounded-3xl border border-line bg-white p-4 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">JSD CMS</p>
            <nav aria-label="Admin" className="mt-3 flex flex-wrap gap-1 lg:flex-col">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-mist hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <form method="post" action="/api/admin/logout" className="mt-3 border-t border-line pt-3">
              <button type="submit" className="w-full rounded-xl bg-ink px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-soft">
                Sign out
              </button>
            </form>
          </div>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
