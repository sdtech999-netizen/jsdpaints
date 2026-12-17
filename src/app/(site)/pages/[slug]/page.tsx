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
    <>
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: page.title }]} />
          <span className="ed-eyebrow ed-eyebrow--coral text-coral">JSD Paints</span>
          <h1 className="ed-title mt-5 max-w-4xl text-ink">{page.title}</h1>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>
      <section className="ed-section-tight bg-paper">
        <Container>
          <div className="ed-panel mx-auto max-w-4xl">
            <PageBlocks blocks={page.blocks} />
          </div>
        </Container>
      </section>
    </>
  );
}
