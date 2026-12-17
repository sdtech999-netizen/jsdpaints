import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/data/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Visible breadcrumb trail plus matching BreadcrumbList structured data.
 * The final crumb is the current page and carries no link or item URL, as
 * schema.org allows.
 */
export function Breadcrumbs({
  items,
  tone = "dark",
  className,
}: {
  items: Crumb[];
  tone?: "dark" | "light";
  className?: string;
}) {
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
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-[11px] font-semibold tracking-wide",
          tone === "light" ? "text-white/65" : "text-ink-muted",
        )}
      >
        <li>
          <Link
            href="/"
            className={cn("transition-colors", tone === "light" ? "hover:text-white" : "hover:text-cobalt")}
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight
              className={cn("h-3 w-3", tone === "light" ? "text-white/30" : "text-ink/25")}
              aria-hidden="true"
            />
            {item.href ? (
              <Link
                href={item.href}
                className={cn("transition-colors", tone === "light" ? "hover:text-white" : "hover:text-cobalt")}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "light" ? "text-white" : "text-ink"}>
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
