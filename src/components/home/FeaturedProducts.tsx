import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { ProductCard } from "@/components/products/ProductCard";
import { countPublishedProducts, getFeaturedProducts } from "@/lib/catalog/products";

export async function FeaturedProducts() {
  const [featured, total] = await Promise.all([getFeaturedProducts(6), countPublishedProducts()]);
  if (!featured.length) return null;

  return (
    <section className="ed-section bg-white">
      <Container>
        <SectionHeading
          eyebrow="Product highlights"
          title={
            <>
              Popular products,{" "}
              <span className="text-cobalt">with prices and pack sizes listed.</span>
            </>
          }
          description="A selection from the JSD catalogue. Each product page shows the range, pack sizes, listed prices and the enquiry route."
          action={
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt hover:underline"
            >
              View all {total} products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, index) => (
            <div
              key={product.slug}
              className={`reveal-ed h-full ${["", "reveal-d1", "reveal-d2"][index % 3]}`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
