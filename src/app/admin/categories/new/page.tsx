import { requireAdminPage } from "@/lib/admin/guard";
import { getCategoryOptions } from "@/lib/catalog/categories";
import { CategoryForm } from "@/components/admin/CategoryForm";

export const dynamic = "force-dynamic";

export default async function NewCategoryPage() {
  await requireAdminPage();
  const parents = await getCategoryOptions();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Categories</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">New category</h1>
      </div>
      <CategoryForm mode="create" parents={parents} />
    </div>
  );
}
