import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin/guard";
import { getPageForAdmin } from "@/lib/catalog/pages";
import { getAllProducts } from "@/lib/catalog/products";
import { getCategoryOptions } from "@/lib/catalog/categories";
import { PagesForm } from "@/components/admin/PagesForm";

export const dynamic = "force-dynamic";

export default async function EditPagePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const [page, products, categories] = await Promise.all([getPageForAdmin(id), getAllProducts(), getCategoryOptions()]);
  if (!page) notFound();

  const productOptions = products.map((product) => ({ slug: product.slug, name: product.name }));
  const categoryOptions = categories.map((category) => ({ slug: category.slug, name: category.name }));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Pages</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Edit: {page.title}</h1>
      </div>
      <PagesForm mode="edit" pageId={page.id} initial={page} productOptions={productOptions} categoryOptions={categoryOptions} />
    </div>
  );
}
