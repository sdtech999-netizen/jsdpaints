import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/admin/guard";
import { getPageForAdmin } from "@/lib/catalog/pages";
import { PageBlocks } from "@/components/pages/PageBlocks";

export const dynamic = "force-dynamic";

export default async function PagePreview({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  const page = await getPageForAdmin(id);
  if (!page) notFound();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Preview (draft or published)</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">{page.title}</h1>
        </div>
        <Link href={`/admin/pages/${id}`} className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink">Back to editor</Link>
      </div>
      <div className="max-w-3xl rounded-3xl border border-line bg-white p-6 shadow-sm">
        <PageBlocks blocks={page.blocks} />
      </div>
    </div>
  );
}
