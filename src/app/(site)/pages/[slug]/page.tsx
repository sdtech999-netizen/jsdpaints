import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageBlocks } from "@/components/pages/PageBlocks";
import { getPageSlugRedirect, getPublishedPageBySlug } from "@/lib/catalog/pages";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublishedPageBySlug(slug);
  if (!page) return { title: "Page not found" };
  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription ?? undefined,
    alternates: { canonical: `/pages/${page.slug}` },
  };
}

export default async function ManagedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPublishedPageBySlug(slug);
  if (!page) {
    const redirectRow = await getPageSlugRedirect(slug);
    if (redirectRow) permanentRedirect(redirectRow.newPath);
    notFound();
  }

  return (
    <section className="section-tight bg-white">
      <Container>
        <Breadcrumbs items={[{ label: page.title }]} />
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{page.title}</h1>
        <div className="mt-8 max-w-3xl">
          <PageBlocks blocks={page.blocks} />
        </div>
      </Container>
    </section>
  );
}
