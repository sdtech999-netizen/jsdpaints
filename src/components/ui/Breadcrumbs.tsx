import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { JsonLd } from "@/components/ui/JsonLd";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Visible breadcrumb trail plus matching BreadcrumbList structured data.
 * The final crumb is the current page and carries no link or item URL, as
 * schema.org allows.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        ...(item.href ? { item: `${site.url}${item.href}` } : {}),
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-muted">
        <li>
          <Link href="/" className="transition-colors hover:text-brand-600">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-line" aria-hidden="true" />
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-brand-600">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={schema} />
    </nav>
  );
}
