import { requireAdminPage } from "@/lib/admin/guard";
import { prisma } from "@/lib/server/prisma";
import { MediaLibrary } from "@/components/admin/MediaLibrary";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  await requireAdminPage();
  const rows = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  const assets = rows.map((row) => ({
    id: row.id,
    url: row.url,
    alt: row.alt,
    mime: row.mime,
    sizeBytes: row.sizeBytes,
    createdAt: row.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Media</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-ink">Media library</h1>
        <p className="mt-1 text-sm text-ink-soft">Upload images and copy their URLs into products and categories.</p>
      </div>
      <MediaLibrary assets={assets} />
    </div>
  );
}
