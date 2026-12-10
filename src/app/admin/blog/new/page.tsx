import { requireAdminPage } from "@/lib/admin/guard";
import { getAllProducts } from "@/lib/catalog/products";
import { plans } from "@/data/plans";
import { BlogForm } from "@/components/admin/BlogForm";

export const dynamic = "force-dynamic";

export default async function NewBlogPostPage() {
  await requireAdminPage();
  const products = (await getAllProducts()).map((product) => ({ slug: product.slug, name: product.name }));
  const planOptions = plans.map((plan) => ({ slug: plan.slug, code: plan.code, name: plan.name }));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Blog</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">New post</h1>
      </div>
      <BlogForm mode="create" products={products} plans={planOptions} />
    </div>
  );
}
