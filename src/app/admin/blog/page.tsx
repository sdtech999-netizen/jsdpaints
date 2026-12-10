import Link from "next/link";
import { requireAdminPage } from "@/lib/admin/guard";
import { getPostsForAdmin } from "@/lib/catalog/blog";
import { BlogRowActions } from "@/components/admin/RowActions";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  await requireAdminPage();
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const q = (params.q ?? "").trim().slice(0, 100);
  const { items, total } = await getPostsForAdmin({ page, pageSize: 20, q });
  const totalPages = Math.max(1, Math.ceil(total / 20));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Content</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Blog posts ({total})</h1>
        </div>
        <Link href="/admin/blog/new" className="inline-flex h-10 items-center rounded-full bg-brand-600 px-4 text-sm font-semibold text-white">New post</Link>
      </div>

      <form method="get" className="flex gap-2">
        <input name="q" defaultValue={q} placeholder="Search title, slug or category" className="h-10 w-full max-w-sm rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400" />
        <button type="submit" className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink">Search</button>
      </form>

      <div className="overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-[#F9FBFD] text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              <th className="px-4 py-3">Post</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((post) => (
              <tr key={post.id} className="border-b border-line/70 align-top last:border-0">
                <td className="px-4 py-3">
                  <Link href={`/admin/blog/${post.id}`} className="font-semibold text-ink hover:text-brand-700">{post.title}</Link>
                  <p className="font-mono text-[11px] text-ink-muted">/blog/{post.slug}</p>
                  {post.isFeatured ? <span className="text-[10px] font-bold uppercase tracking-wide text-amber-600">Featured</span> : null}
                </td>
                <td className="px-4 py-3 text-ink-soft">{post.category ?? "—"}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">{post.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/blog/${post.id}`} className="text-xs font-semibold text-brand-700 hover:underline">Edit</Link>
                    <BlogRowActions id={post.id} name={post.title} status={post.status} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 ? <p className="px-4 py-10 text-center text-sm text-ink-soft">No posts found.</p> : null}
      </div>

      <div className="flex items-center justify-between text-sm text-ink-soft">
        <p>Page {page} of {totalPages}</p>
        <div className="flex gap-2">
          {page > 1 ? <Link href={`/admin/blog?page=${page - 1}${q ? `&q=${encodeURIComponent(q)}` : ""}`} className="inline-flex h-9 items-center rounded-full border border-line bg-white px-3 text-xs font-semibold text-ink">Previous</Link> : null}
          {page < totalPages ? <Link href={`/admin/blog?page=${page + 1}${q ? `&q=${encodeURIComponent(q)}` : ""}`} className="inline-flex h-9 items-center rounded-full border border-line bg-white px-3 text-xs font-semibold text-ink">Next</Link> : null}
        </div>
      </div>
    </div>
  );
}
