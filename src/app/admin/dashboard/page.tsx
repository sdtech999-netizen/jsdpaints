import Link from "next/link";
import { requireAdminPage } from "@/lib/admin/guard";
import { getAdminProductCounts } from "@/lib/catalog/products";
import { prisma } from "@/lib/server/prisma";
import { listLeads } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminPage();

  const [productCounts, categoryCount, blogCount, leads] = await Promise.all([
    getAdminProductCounts(),
    prisma.category.count(),
    prisma.blogPost.count(),
    listLeads(5),
  ]);

  const stats = [
    { label: "Products", value: productCounts.total, href: "/admin/products" },
    { label: "Published", value: productCounts.published, href: "/admin/products" },
    { label: "Drafts", value: productCounts.draft, href: "/admin/products" },
    { label: "Categories", value: categoryCount, href: "/admin/categories" },
    { label: "Blog posts", value: blogCount, href: "/admin" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Overview</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-ink-soft">Manage content for the public website.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="rounded-2xl border border-line bg-white p-4 shadow-sm transition-colors hover:border-brand-200">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">{stat.label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">Quick actions</h2>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/admin/products/new" className="inline-flex h-10 items-center rounded-full bg-brand-600 px-4 text-xs font-semibold text-white">New product</Link>
            <Link href="/admin/categories/new" className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-xs font-semibold text-ink">New category</Link>
            <Link href="/admin/media" className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-xs font-semibold text-ink">Media library</Link>
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink">Recent leads</h2>
            <Link href="/admin/leads" className="text-xs font-bold text-brand-700 hover:underline">View all</Link>
          </div>
          {leads.length === 0 ? (
            <p className="mt-3 text-sm text-ink-soft">No recent leads.</p>
          ) : (
            <ul className="mt-3 divide-y divide-line/70">
              {leads.map((lead) => (
                <li key={lead.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-ink">{lead.name}</span>
                    <span className="text-[11px] text-ink-muted">{lead.type} · {formatDate(lead.receivedAt)}</span>
                  </span>
                  <a href={`tel:+91${lead.phone}`} className="shrink-0 text-xs font-semibold text-brand-700 hover:underline">+91 {lead.phone}</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
