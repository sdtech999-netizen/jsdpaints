import Link from "next/link";
import { requireAdminPage } from "@/lib/admin/guard";
import { getAllCategories } from "@/lib/catalog/categories";
import { CategoryRowActions } from "@/components/admin/RowActions";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  await requireAdminPage();
  const categories = await getAllCategories();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Catalog</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Categories ({categories.length})</h1>
        </div>
        <Link href="/admin/categories/new" className="inline-flex h-10 items-center rounded-full bg-brand-600 px-4 text-sm font-semibold text-white">
          New category
        </Link>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-[#F9FBFD] text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Parent</th>
              <th className="px-4 py-3">Products</th>
              <th className="px-4 py-3">Subcategories</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-b border-line/70 align-top last:border-0">
                <td className="px-4 py-3">
                  <Link href={`/admin/categories/${category.id}`} className="font-semibold text-ink hover:text-brand-700">
                    {category.name}
                  </Link>
                  <p className="font-mono text-[11px] text-ink-muted">/{category.slug}</p>
                </td>
                <td className="px-4 py-3 text-ink-soft">{category.parentName ?? "—"}</td>
                <td className="px-4 py-3 text-ink-soft">{category.productCount}</td>
                <td className="px-4 py-3 text-ink-soft">{category.childCount}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">{category.status}</span>
                </td>
                <td className="px-4 py-3">
                  <CategoryRowActions id={category.id} name={category.name} status={category.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
