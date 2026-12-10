/**
 * Static fallbacks built from the original website data, used only when the
 * database is temporarily unavailable so public pages keep rendering.
 */
import { products, productCategories, productSpecs, type Product } from "@/data/products";
import { blogPosts, type BlogPost } from "@/data/blog";
import {
  RANGE_LABELS,
  type CategoryView,
  type ProductDetailView,
  type ProductListView,
} from "./types";
import type { BlogPostView } from "./blog";

function categoryName(slug: string): string {
  return productCategories.find((category) => category.slug === slug)?.name ?? "";
}

function fromPriceOf(product: Product): number | null {
  const prices = product.packs.map((pack) => pack.price).filter((price): price is number => price !== null);
  return prices.length ? Math.min(...prices) : null;
}

function toList(product: Product): ProductListView {
  return {
    slug: product.slug,
    name: product.name,
    summary: product.summary,
    type: product.type,
    range: product.range,
    rangeLabel: RANGE_LABELS[product.range],
    featured: Boolean(product.featured),
    priceOnRequest: Boolean(product.priceOnRequest),
    packSizes: product.packs.map((pack) => pack.size),
    fromPrice: fromPriceOf(product),
    categorySlugs: product.categories,
    categoryName: categoryName(product.category),
    image: product.image ?? null,
    accent: product.accent,
  };
}

function toDetail(product: Product): ProductDetailView {
  const specs = productSpecs(product);
  return {
    ...toList(product),
    description: null,
    application: product.application,
    accent: product.accent,
    benefits: product.benefits,
    packs: product.packs.map((pack) => ({ size: pack.size, label: null, price: pack.price })),
    specs: [
      { label: "Suitability", value: specs.suitability },
      { label: "Finishes", value: specs.finishes },
      { label: "Coverage", value: specs.coverage },
      { label: "Drying time", value: specs.dryingTime },
      { label: "Technical data", value: specs.technicalData },
      { label: "Application note", value: specs.applicationNote },
    ],
    images: product.image ? [{ url: product.image, alt: product.name, isPrimary: true }] : [],
    categories: product.categories.map((slug) => ({ slug, name: categoryName(slug) })),
    seoTitle: null,
    seoDescription: null,
  };
}

export function staticProductList(): ProductListView[] {
  return products.map(toList);
}

export function staticFeaturedProducts(limit = 6): ProductListView[] {
  return products.filter((product) => product.featured).slice(0, limit).map(toList);
}

export function staticProductBySlug(slug: string): ProductDetailView | null {
  const product = products.find((item) => item.slug === slug);
  return product ? toDetail(product) : null;
}

export function staticProductsByCategory(categorySlug: string): ProductListView[] {
  return products.filter((product) => product.categories.includes(categorySlug)).map(toList);
}

export function staticRelatedProducts(slug: string, limit = 3): ProductListView[] {
  const product = products.find((item) => item.slug === slug);
  if (!product) return [];
  return products
    .filter(
      (candidate) =>
        candidate.slug !== slug &&
        candidate.categories.some((category) => product.categories.includes(category)),
    )
    .slice(0, limit)
    .map(toList);
}

export function staticProductSlugs(): string[] {
  return products.map((product) => product.slug);
}

export function staticCategories(): CategoryView[] {
  return productCategories.map((category) => ({
    slug: category.slug,
    name: category.name,
    short: category.short,
    description: category.description,
    image: category.image,
    imageAlt: category.imageAlt,
    accent: category.accent,
    icon: category.icon,
    sortOrder: 0,
  }));
}

export function staticCategoryBySlug(slug: string): CategoryView | null {
  const category = productCategories.find((item) => item.slug === slug);
  if (!category) return null;
  return {
    slug: category.slug,
    name: category.name,
    short: category.short,
    description: category.description,
    image: category.image,
    imageAlt: category.imageAlt,
    accent: category.accent,
    icon: category.icon,
    sortOrder: 0,
  };
}

function toBlog(post: BlogPost): BlogPostView {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: post.date,
    readingTime: post.readingTime,
    image: post.image,
    imageAlt: post.imageAlt,
    sections: post.sections.map((section) => ({
      heading: section.heading,
      paragraphs: section.paragraphs,
      bullets: section.bullets,
    })),
    faqs: (post.faqs ?? []).map((faq) => ({ ...faq })),
    productLinks: post.productLinks ?? [],
    planLinks: post.planLinks ?? [],
    featured: Boolean(post.featured),
    seoTitle: null,
    seoDescription: null,
  };
}

export function staticBlogPosts(): BlogPostView[] {
  return blogPosts.map(toBlog);
}

export function staticBlogBySlug(slug: string): BlogPostView | null {
  const post = blogPosts.find((item) => item.slug === slug);
  return post ? toBlog(post) : null;
}

export function staticRelatedPosts(slug: string, category: string, limit = 3): BlogPostView[] {
  return blogPosts
    .filter((post) => post.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === category) - Number(a.category === category) || b.date.localeCompare(a.date),
    )
    .slice(0, limit)
    .map(toBlog);
}
