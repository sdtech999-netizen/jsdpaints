import { requireAdminPage } from "@/lib/admin/guard";
import { getCategoryOptions } from "@/lib/catalog/categories";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  await requireAdminPage();
  const categories = await getCategoryOptions();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Products</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">New product</h1>
      </div>
      <ProductForm mode="create" categories={categories} />
    </div>
  );
}
