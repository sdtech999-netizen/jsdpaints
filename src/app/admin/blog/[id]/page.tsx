import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin/guard";
import { getPostForAdmin } from "@/lib/catalog/blog";
import { getAllProducts } from "@/lib/catalog/products";
import { plans } from "@/data/plans";
import { BlogForm } from "@/components/admin/BlogForm";

export const dynamic = "force-dynamic";

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const [post, productRows] = await Promise.all([getPostForAdmin(id), getAllProducts()]);
  if (!post) notFound();

  const products = productRows.map((product) => ({ slug: product.slug, name: product.name }));
  const planOptions = plans.map((plan) => ({ slug: plan.slug, code: plan.code, name: plan.name }));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Blog</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Edit: {post.title}</h1>
      </div>
      <BlogForm mode="edit" postId={post.id} initial={post} products={products} plans={planOptions} />
    </div>
  );
}
