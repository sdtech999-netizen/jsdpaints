/**
 * Typed page content blocks. Blocks are stored as JSON and normalised on both
 * write and read, so malformed data can never crash a page. Rendering is done
 * with React elements only — no HTML injection.
 */
import { cleanText } from "@/lib/leads/schema";
import { isValidSlug } from "@/lib/admin/slug";

export type PageBlock =
  | { type: "heading"; text: string; level: 2 | 3 }
  | { type: "richtext"; text: string }
  | { type: "image"; url: string; alt: string; caption?: string }
  | { type: "imageText"; url: string; alt: string; heading: string; text: string; imageSide: "left" | "right" }
  | { type: "cta"; heading: string; text: string; label: string; href: string }
  | { type: "featureList"; heading?: string; items: string[] }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "productRef"; slug: string }
  | { type: "categoryRef"; slug: string };

export const PAGE_BLOCK_TYPES = [
  "heading",
  "richtext",
  "image",
  "imageText",
  "cta",
  "featureList",
  "faq",
  "productRef",
  "categoryRef",
] as const;

function str(value: unknown, max: number, multiline = false): string {
  return cleanText(value, max, { multiline });
}

function safeHref(value: unknown): string | null {
  const href = typeof value === "string" ? value.trim() : "";
  if (!href) return null;
  if (href.startsWith("/") && !href.startsWith("//")) return href.slice(0, 300);
  if (/^https?:\/\//i.test(href)) return href.slice(0, 300);
  return null;
}

function safeImageUrl(value: unknown): string | null {
  const url = typeof value === "string" ? value.trim() : "";
  if (!url) return null;
  if (url.startsWith("/") && !url.startsWith("//")) return url.slice(0, 500);
  if (/^https?:\/\//i.test(url)) return url.slice(0, 500);
  return null;
}

export function normalizeBlocks(input: unknown): PageBlock[] {
  if (!Array.isArray(input)) return [];
  const blocks: PageBlock[] = [];

  for (const raw of input.slice(0, 60)) {
    if (!raw || typeof raw !== "object") continue;
    const block = raw as Record<string, unknown>;
    const type = block.type;

    switch (type) {
      case "heading": {
        const text = str(block.text, 200);
        if (text) blocks.push({ type: "heading", text, level: block.level === 3 ? 3 : 2 });
        break;
      }
      case "richtext": {
        const text = str(block.text, 20000, true);
        if (text) blocks.push({ type: "richtext", text });
        break;
      }
      case "image": {
        const url = safeImageUrl(block.url);
        if (url) {
          const caption = str(block.caption, 300);
          blocks.push({ type: "image", url, alt: str(block.alt, 200), ...(caption ? { caption } : {}) });
        }
        break;
      }
      case "imageText": {
        const url = safeImageUrl(block.url);
        if (url) {
          blocks.push({
            type: "imageText",
            url,
            alt: str(block.alt, 200),
            heading: str(block.heading, 200),
            text: str(block.text, 4000, true),
            imageSide: block.imageSide === "right" ? "right" : "left",
          });
        }
        break;
      }
      case "cta": {
        const label = str(block.label, 60);
        const href = safeHref(block.href);
        if (label && href) {
          blocks.push({ type: "cta", heading: str(block.heading, 200), text: str(block.text, 600, true), label, href });
        }
        break;
      }
      case "featureList": {
        const items = Array.isArray(block.items)
          ? block.items.map((item) => str(item, 300, true)).filter(Boolean).slice(0, 20)
          : [];
        if (items.length) {
          const heading = str(block.heading, 200);
          blocks.push({ type: "featureList", items, ...(heading ? { heading } : {}) });
        }
        break;
      }
      case "faq": {
        const items = Array.isArray(block.items)
          ? block.items
              .map((item) => {
                const record = (item ?? {}) as Record<string, unknown>;
                return { question: str(record.question, 300), answer: str(record.answer, 4000, true) };
              })
              .filter((item) => item.question && item.answer)
              .slice(0, 30)
          : [];
        if (items.length) blocks.push({ type: "faq", items });
        break;
      }
      case "productRef": {
        const slug = str(block.slug, 120);
        if (isValidSlug(slug)) blocks.push({ type: "productRef", slug });
        break;
      }
      case "categoryRef": {
        const slug = str(block.slug, 120);
        if (isValidSlug(slug)) blocks.push({ type: "categoryRef", slug });
        break;
      }
      default:
        break;
    }
  }

  return blocks;
}
