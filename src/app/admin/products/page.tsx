import Link from "next/link";
import { requireAdminPage } from "@/lib/admin/guard";
import { getAllProducts } from "@/lib/catalog/products";
import { ProductRowActions } from "@/components/admin/RowActions";

export const dynamic = "force-dynamic";

const statusClass: Record<string, string> = {
  PUBLISHED: "bg-emerald-50 text-emerald-700",
  DRAFT: "bg-amber-50 text-amber-700",
  ARCHIVED: "bg-slate-100 text-slate-600",
};

export default async function AdminProductsPage() {
  await requireAdminPage();
  const products = await getAllProducts();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Catalog</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Products ({products.length})</h1>
        </div>
        <Link href="/admin/products/new" className="inline-flex h-10 items-center rounded-full bg-brand-600 px-4 text-sm font-semibold text-white">
          New product
        </Link>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-[#F9FBFD] text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Range</th>
              <th className="px-4 py-3">Packs</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-line/70 align-top last:border-0">
                <td className="px-4 py-3">
                  <Link href={`/admin/products/${product.id}`} className="font-semibold text-ink hover:text-brand-700">
                    {product.name}
                  </Link>
                  <p className="font-mono text-[11px] text-ink-muted">/{product.slug}</p>
                  {product.isFeatured ? <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600">Featured</span> : null}
                </td>
                <td className="px-4 py-3 text-ink-soft">{product.categoryName || "—"}</td>
                <td className="px-4 py-3 text-ink-soft">{product.range}</td>
                <td className="px-4 py-3 text-ink-soft">{product.packCount}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${statusClass[product.status] ?? ""}`}>
                    {product.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <ProductRowActions id={product.id} name={product.name} status={product.status} isFeatured={product.isFeatured} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 ? <p className="px-4 py-10 text-center text-sm text-ink-soft">No products yet.</p> : null}
      </div>
    </div>
  );
}
