import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { PageBlock } from "@/lib/content/blocks";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { getProductBySlug } from "@/lib/catalog/products";
import { getCategoryBySlug } from "@/lib/catalog/categories";
import { formatINR } from "@/lib/utils";

function paragraphs(text: string): string[] {
  return text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
}

export async function PageBlocks({ blocks }: { blocks: PageBlock[] }) {
  const rendered = await Promise.all(
    blocks.map(async (block, index) => {
      switch (block.type) {
        case "heading":
          return block.level === 3 ? (
            <h2 key={index} className="font-display text-xl font-bold text-ink">{block.text}</h2>
          ) : (
            <h2 key={index} className="font-display text-2xl font-bold tracking-tight text-ink">{block.text}</h2>
          );
        case "richtext":
          return (
            <div key={index} className="space-y-3">
              {paragraphs(block.text).map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-ink-soft">{paragraph}</p>
              ))}
            </div>
          );
        case "image":
          return (
            <figure key={index} className="space-y-2">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-cloud">
                <SafeImage src={block.url} alt={block.alt} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" />
              </div>
              {block.caption ? <figcaption className="text-center text-[11px] text-ink-muted">{block.caption}</figcaption> : null}
            </figure>
          );
        case "imageText":
          return (
            <div key={index} className="grid items-center gap-6 sm:grid-cols-2">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-cloud ${block.imageSide === "right" ? "sm:order-2" : ""}`}>
                <SafeImage src={block.url} alt={block.alt} fill sizes="(max-width: 640px) 100vw, 380px" className="object-cover" />
              </div>
              <div>
                {block.heading ? <h2 className="font-display text-xl font-bold text-ink">{block.heading}</h2> : null}
                {paragraphs(block.text).map((paragraph, i) => (
                  <p key={i} className="mt-2 text-sm leading-relaxed text-ink-soft">{paragraph}</p>
                ))}
              </div>
            </div>
          );
        case "cta":
          return (
            <div key={index} className="rounded-3xl bg-gradient-to-br from-brand-600 to-[#0A304F] p-6 text-center sm:text-left">
              {block.heading ? <h2 className="font-display text-xl font-bold text-white">{block.heading}</h2> : null}
              {block.text ? <p className="mt-1 text-sm text-white/75">{block.text}</p> : null}
              <div className="mt-4">
                <Button href={block.href} variant="accent" size="md">{block.label}</Button>
              </div>
            </div>
          );
        case "featureList":
          return (
            <div key={index}>
              {block.heading ? <h2 className="font-display text-xl font-bold text-ink">{block.heading}</h2> : null}
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {block.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        case "faq":
          return (
            <div key={index} className="space-y-3">
              {block.items.map((faq, i) => (
                <details key={i} className="rounded-2xl border border-line bg-white p-4">
                  <summary className="cursor-pointer font-semibold text-ink">{faq.question}</summary>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-ink-soft">{faq.answer}</p>
                </details>
              ))}
            </div>
          );
        case "productRef": {
          const product = await getProductBySlug(block.slug);
          if (!product) return null;
          return (
            <Link key={index} href={`/products/${product.slug}`} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm hover:border-brand-200">
              <span>
                <span className="block text-sm font-bold text-ink">{product.name}</span>
                <span className="block text-xs text-ink-soft">{product.summary}</span>
              </span>
              <span className="shrink-0 text-sm font-bold text-brand-700">{product.fromPrice ? formatINR(product.fromPrice) : "Enquire"}</span>
            </Link>
          );
        }
        case "categoryRef": {
          const category = await getCategoryBySlug(block.slug);
          if (!category) return null;
          return (
            <Link key={index} href={`/products?category=${category.slug}`} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm hover:border-brand-200">
              <span>
                <span className="block text-sm font-bold text-ink">{category.name}</span>
                <span className="block text-xs text-ink-soft">{category.short}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
            </Link>
          );
        }
        default:
          return null;
      }
    }),
  );

  return <div className="space-y-8">{rendered}</div>;
}
