"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PageBlock } from "@/lib/content/blocks";

type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface PageFormInitial {
  slug: string;
  title: string;
  status: Status;
  seoTitle: string | null;
  seoDescription: string | null;
  blocks: PageBlock[];
}

const input = "h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const area = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const labelCls = "mb-1 block text-xs font-semibold text-ink-soft";
const btn = "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold";

const TYPES: { value: PageBlock["type"]; label: string }[] = [
  { value: "heading", label: "Heading" },
  { value: "richtext", label: "Rich text" },
  { value: "image", label: "Image" },
  { value: "imageText", label: "Image with text" },
  { value: "cta", label: "CTA" },
  { value: "featureList", label: "Feature list" },
  { value: "faq", label: "FAQ" },
  { value: "productRef", label: "Product reference" },
  { value: "categoryRef", label: "Category reference" },
];

export function PagesForm({
  mode,
  pageId,
  initial,
  productOptions,
  categoryOptions,
}: {
  mode: "create" | "edit";
  pageId?: string;
  initial?: PageFormInitial;
  productOptions: { slug: string; name: string }[];
  categoryOptions: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [status, setStatus] = useState<Status>(initial?.status ?? "DRAFT");
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [blocks, setBlocks] = useState<PageBlock[]>(initial?.blocks ?? []);
  const [addType, setAddType] = useState<PageBlock["type"]>("heading");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function defaultBlock(type: PageBlock["type"]): PageBlock {
    switch (type) {
      case "heading": return { type: "heading", text: "", level: 2 };
      case "richtext": return { type: "richtext", text: "" };
      case "image": return { type: "image", url: "", alt: "" };
      case "imageText": return { type: "imageText", url: "", alt: "", heading: "", text: "", imageSide: "left" };
      case "cta": return { type: "cta", heading: "", text: "", label: "", href: "/contact" };
      case "featureList": return { type: "featureList", heading: "", items: [""] };
      case "faq": return { type: "faq", items: [{ question: "", answer: "" }] };
      case "productRef": return { type: "productRef", slug: productOptions[0]?.slug ?? "" };
      case "categoryRef": return { type: "categoryRef", slug: categoryOptions[0]?.slug ?? "" };
    }
    return { type: "richtext", text: "" };
  }

  function patchBlock(index: number, changes: Record<string, unknown>) {
    setBlocks((prev) => prev.map((block, i) => (i === index ? ({ ...(block as Record<string, unknown>), ...changes } as unknown as PageBlock) : block)));
  }

  function removeBlock(index: number) {
    setBlocks((prev) => prev.filter((_, i) => i !== index));
  }

  function move(index: number, delta: number) {
    setBlocks((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage("");
    setErrors({});
    const payload = { title, slug, status, seoTitle, seoDescription, blocks };
    const url = mode === "create" ? "/api/admin/pages" : `/api/admin/pages/${pageId}`;
    const response = await fetch(url, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };
    if (response.ok && data.ok) {
      router.push("/admin/pages");
      router.refresh();
      return;
    }
    setSaving(false);
    if (data.errors) setErrors(data.errors);
    setMessage(data.message || "Could not save the page.");
  }

  const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120);

  return (
    <form onSubmit={submit} className="space-y-6">
      {message ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p> : null}

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="pg-title">Title</label>
            <input id="pg-title" className={input} value={title} onChange={(e) => setTitle(e.target.value)} />
            {errors.title ? <p className="mt-1 text-[11px] text-red-600">{errors.title}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="pg-slug">Slug</label>
            <div className="flex gap-2">
              <input id="pg-slug" className={input} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder={slugify(title)} />
              <button type="button" className={`${btn} shrink-0 border border-line bg-white text-ink`} onClick={() => setSlug(slugify(title))}>Generate</button>
            </div>
            {errors.slug ? <p className="mt-1 text-[11px] text-red-600">{errors.slug}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="pg-status">Status</label>
            <select id="pg-status" className={input} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="pg-seo-title">SEO title</label>
            <input id="pg-seo-title" className={input} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="pg-seo-desc">SEO description</label>
            <textarea id="pg-seo-desc" rows={2} className={area} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} />
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-ink">Content blocks</h2>
          <div className="flex items-center gap-2">
            <select className={`${input} w-44`} value={addType} onChange={(e) => setAddType(e.target.value as PageBlock["type"])}>
              {TYPES.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
            </select>
            <button type="button" className={`${btn} bg-brand-600 text-white`} onClick={() => setBlocks((prev) => [...prev, defaultBlock(addType)])}>Add block</button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {blocks.map((block, index) => (
            <div key={index} className="rounded-2xl border border-line p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded-full bg-mist px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-soft">{block.type}</span>
                <div className="flex gap-1">
                  <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => move(index, -1)}>↑</button>
                  <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => move(index, 1)}>↓</button>
                  <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => removeBlock(index)}>Remove</button>
                </div>
              </div>

              {block.type === "heading" ? (
                <div className="flex gap-2">
                  <input className={input} placeholder="Heading text" value={block.text} onChange={(e) => patchBlock(index, { text: e.target.value })} />
                  <select className={`${input} w-24`} value={block.level} onChange={(e) => patchBlock(index, { level: Number(e.target.value) })}>
                    <option value={2}>H2</option>
                    <option value={3}>H3</option>
                  </select>
                </div>
              ) : null}

              {block.type === "richtext" ? (
                <textarea className={area} rows={5} placeholder="Text (blank line between paragraphs; no HTML)" value={block.text} onChange={(e) => patchBlock(index, { text: e.target.value })} />
              ) : null}

              {block.type === "image" ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  <input className={input} placeholder="Image URL" value={block.url} onChange={(e) => patchBlock(index, { url: e.target.value })} />
                  <input className={input} placeholder="Alt text" value={block.alt} onChange={(e) => patchBlock(index, { alt: e.target.value })} />
                  <input className={`${input} sm:col-span-2`} placeholder="Caption (optional)" value={block.caption ?? ""} onChange={(e) => patchBlock(index, { caption: e.target.value })} />
                </div>
              ) : null}

              {block.type === "imageText" ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  <input className={input} placeholder="Image URL" value={block.url} onChange={(e) => patchBlock(index, { url: e.target.value })} />
                  <input className={input} placeholder="Alt text" value={block.alt} onChange={(e) => patchBlock(index, { alt: e.target.value })} />
                  <input className={input} placeholder="Heading" value={block.heading} onChange={(e) => patchBlock(index, { heading: e.target.value })} />
                  <select className={input} value={block.imageSide} onChange={(e) => patchBlock(index, { imageSide: e.target.value })}>
                    <option value="left">Image left</option>
                    <option value="right">Image right</option>
                  </select>
                  <textarea className={`${area} sm:col-span-2`} rows={4} placeholder="Text" value={block.text} onChange={(e) => patchBlock(index, { text: e.target.value })} />
                </div>
              ) : null}

              {block.type === "cta" ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  <input className={input} placeholder="Heading" value={block.heading} onChange={(e) => patchBlock(index, { heading: e.target.value })} />
                  <input className={input} placeholder="Button label" value={block.label} onChange={(e) => patchBlock(index, { label: e.target.value })} />
                  <input className={input} placeholder="Link (/path or https://)" value={block.href} onChange={(e) => patchBlock(index, { href: e.target.value })} />
                  <input className={input} placeholder="Text" value={block.text} onChange={(e) => patchBlock(index, { text: e.target.value })} />
                </div>
              ) : null}

              {block.type === "featureList" ? (
                <div className="space-y-2">
                  <input className={input} placeholder="Heading (optional)" value={block.heading ?? ""} onChange={(e) => patchBlock(index, { heading: e.target.value })} />
                  {block.items.map((item, i) => (
                    <div key={i} className="flex gap-2">
                      <input className={input} value={item} onChange={(e) => patchBlock(index, { items: block.items.map((v, j) => (j === i ? e.target.value : v)) })} />
                      <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => patchBlock(index, { items: [...block.items, ""] })}>Add</button>
                      <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => patchBlock(index, { items: block.items.filter((_, j) => j !== i) })}>×</button>
                    </div>
                  ))}
                </div>
              ) : null}

              {block.type === "faq" ? (
                <div className="space-y-2">
                  {block.items.map((item, i) => (
                    <div key={i} className="grid gap-2 rounded-xl border border-line p-2">
                      <input className={input} placeholder="Question" value={item.question} onChange={(e) => patchBlock(index, { items: block.items.map((v, j) => (j === i ? { ...v, question: e.target.value } : v)) })} />
                      <textarea className={area} rows={2} placeholder="Answer" value={item.answer} onChange={(e) => patchBlock(index, { items: block.items.map((v, j) => (j === i ? { ...v, answer: e.target.value } : v)) })} />
                      <div className="text-right">
                        <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => patchBlock(index, { items: [...block.items, { question: "", answer: "" }] })}>Add FAQ</button>
                        <button type="button" className={`${btn} ml-1 border border-red-200 bg-white text-red-700`} onClick={() => patchBlock(index, { items: block.items.filter((_, j) => j !== i) })}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {block.type === "productRef" ? (
                <select className={input} value={block.slug} onChange={(e) => patchBlock(index, { slug: e.target.value })}>
                  <option value="">Select a product</option>
                  {productOptions.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
                </select>
              ) : null}

              {block.type === "categoryRef" ? (
                <select className={input} value={block.slug} onChange={(e) => patchBlock(index, { slug: e.target.value })}>
                  <option value="">Select a category</option>
                  {categoryOptions.map((option) => <option key={option.slug} value={option.slug}>{option.name}</option>)}
                </select>
              ) : null}
            </div>
          ))}
          {blocks.length === 0 ? <p className="text-sm text-ink-soft">No blocks yet. Add a block to start building the page.</p> : null}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center rounded-full bg-brand-600 px-6 text-sm font-semibold text-white disabled:opacity-60">
          {saving ? "Saving…" : mode === "create" ? "Create page" : "Save changes"}
        </button>
        <button type="button" onClick={() => router.push("/admin/pages")} className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink">Cancel</button>
        {mode === "edit" && pageId ? (
          <Link href={`/admin/pages/${pageId}/preview`} target="_blank" className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-brand-700">Preview</Link>
        ) : null}
      </div>
    </form>
  );
}
