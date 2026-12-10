import { getPublishedCategories } from "@/lib/catalog/categories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const categories = await getPublishedCategories();
  return Response.json(
    { categories: categories.map((category) => ({ slug: category.slug, name: category.name })) },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
  );
}
