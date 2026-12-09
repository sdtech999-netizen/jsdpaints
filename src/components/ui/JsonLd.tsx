/**
 * Renders schema.org JSON-LD. `<` is escaped so the payload can never close the
 * script tag, even if a product or article string contains one.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
