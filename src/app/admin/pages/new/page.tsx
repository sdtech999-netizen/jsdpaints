import { requireAdminPage } from "@/lib/admin/guard";
import { getAllProducts } from "@/lib/catalog/products";
import { getCategoryOptions } from "@/lib/catalog/categories";
import { PagesForm } from "@/components/admin/PagesForm";

export const dynamic = "force-dynamic";

export default async function NewPagePage() {
  await requireAdminPage();
  const [products, categories] = await Promise.all([getAllProducts(), getCategoryOptions()]);
  const productOptions = products.map((product) => ({ slug: product.slug, name: product.name }));
  const categoryOptions = categories.map((category) => ({ slug: category.slug, name: category.name }));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Pages</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">New page</h1>
      </div>
      <PagesForm mode="create" productOptions={productOptions} categoryOptions={categoryOptions} />
    </div>
  );
}
