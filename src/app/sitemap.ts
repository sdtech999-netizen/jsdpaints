import type { MetadataRoute } from "next";
import { plans } from "@/data/plans";
import { getPublishedPosts } from "@/lib/catalog/blog";
import { getPublishedPagesForSitemap } from "@/lib/catalog/pages";
import { getPublishedProductSlugs } from "@/lib/catalog/products";
import { site } from "@/data/site";

/**
 * Sitemap built from published database content (products, blog, pages) plus
 * the static business plans (until migrated). Drafts/archived are excluded.
 */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/business-opportunities", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
    { path: "/data-deletion", priority: 0.2, changeFrequency: "monthly" },
  ];

  const [productSlugs, posts, pages] = await Promise.all([
    getPublishedProductSlugs(),
    getPublishedPosts(),
    getPublishedPagesForSitemap(),
  ]);

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...productSlugs.map((slug) => ({
      url: `${site.url}/products/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...plans.map((plan) => ({
      url: `${site.url}/business-opportunities/${plan.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...pages.map((page) => ({
      url: `${site.url}/pages/${page.slug}`,
      lastModified: page.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
