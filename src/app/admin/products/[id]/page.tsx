import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin/guard";
import { getCategoryOptions } from "@/lib/catalog/categories";
import { getProductForAdmin } from "@/lib/catalog/products";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const [product, categories] = await Promise.all([getProductForAdmin(id), getCategoryOptions()]);
  if (!product) notFound();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Products</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Edit: {product.name}</h1>
      </div>
      <ProductForm mode="edit" productId={product.id} categories={categories} initial={product} />
    </div>
  );
}
