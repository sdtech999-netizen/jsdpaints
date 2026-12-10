import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin/guard";
import { getCategoryByIdForAdmin, getCategoryOptions } from "@/lib/catalog/categories";
import { CategoryForm } from "@/components/admin/CategoryForm";

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const [category, options] = await Promise.all([getCategoryByIdForAdmin(id), getCategoryOptions()]);
  if (!category) notFound();

  const parents = options.filter((option) => option.id !== id);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Categories</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Edit: {category.name}</h1>
      </div>
      <CategoryForm mode="edit" categoryId={category.id} parents={parents} initial={category} />
    </div>
  );
}
