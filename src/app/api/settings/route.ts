import { getPublicSettings } from "@/lib/catalog/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public settings only — never secrets or private configuration. */
export async function GET() {
  const settings = await getPublicSettings();
  return Response.json(
    {
      name: settings.name,
      tagline: settings.tagline,
      description: settings.description,
      email: settings.email,
      phones: settings.phones,
      whatsapp: settings.whatsapp,
      address: settings.address,
      social: settings.social,
      seo: settings.seo,
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
  );
}
