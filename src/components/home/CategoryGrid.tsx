import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CategoryCard } from "@/components/products/CategoryCard";
import { getPublishedCategories } from "@/lib/catalog/categories";
import { getPublishedProducts } from "@/lib/catalog/products";

export async function CategoryGrid() {
  const [categories, products] = await Promise.all([getPublishedCategories(), getPublishedProducts()]);

  const counts = new Map<string, number>();
  for (const product of products) {
    for (const slug of product.categorySlugs) {
      counts.set(slug, (counts.get(slug) ?? 0) + 1);
    }
  }

  if (!categories.length) return null;

  return (
    <section className="section bg-[#F7FAFD]">
      <Container>
        <SectionHeading
          eyebrow="Explore our products"
          title={
            <>
              Browse by category. <span className="text-brand-600">Find the right starting point.</span>
            </>
          }
          description="Browse by the job you need to do — from a fresh interior coat to terrace cooling and waterproofing. Each category brings together the economy and premium options available from JSD."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} count={counts.get(category.slug) ?? 0} />
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/products" variant="primary" size="lg">
            View the full catalogue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Ask for a product recommendation
          </Button>
        </div>
      </Container>
    </section>
  );
}
