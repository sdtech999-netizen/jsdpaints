"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface BlogFormInitial {
  slug: string;
  title: string;
  excerpt: string;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  author: string | null;
  category: string | null;
  readingTime: string | null;
  isFeatured: boolean;
  status: Status;
  seoTitle: string | null;
  seoDescription: string | null;
  sections: { heading: string; body: string; bullets: string }[];
  faqs: { question: string; answer: string }[];
  productSlugs: string[];
  planSlugs: string[];
}

const input = "h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const area = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const labelCls = "mb-1 block text-xs font-semibold text-ink-soft";
const btn = "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold";

export function BlogForm({
  mode,
  postId,
  initial,
  products,
  plans,
}: {
  mode: "create" | "edit";
  postId?: string;
  initial?: BlogFormInitial;
  products: { slug: string; name: string }[];
  plans: { slug: string; code: string; name: string }[];
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [coverImageUrl, setCoverImageUrl] = useState(initial?.coverImageUrl ?? "");
  const [coverImageAlt, setCoverImageAlt] = useState(initial?.coverImageAlt ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "JSD Paints");
  const [category, setCategory] = useState(initial?.category ?? "Paint Guides");
  const [readingTime, setReadingTime] = useState(initial?.readingTime ?? "4 min read");
  const [status, setStatus] = useState<Status>(initial?.status ?? "DRAFT");
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [sections, setSections] = useState(
    initial?.sections?.length ? initial.sections : [{ heading: "", body: "", bullets: "" }],
  );
  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>(initial?.faqs ?? []);
  const [productSlugs, setProductSlugs] = useState<string[]>(initial?.productSlugs ?? []);
  const [planSlugs, setPlanSlugs] = useState<string[]>(initial?.planSlugs ?? []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  async function uploadCover(file: File) {
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; asset?: { url: string }; message?: string };
    if (response.ok && data.ok && data.asset) setCoverImageUrl(data.asset.url);
    else setMessage(data.message || "Image upload failed.");
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage("");
    setErrors({});

    const payload = {
      title,
      slug,
      excerpt,
      coverImageUrl: coverImageUrl || null,
      coverImageAlt: coverImageAlt || null,
      author,
      category,
      readingTime,
      status,
      isFeatured,
      seoTitle,
      seoDescription,
      sections,
      faqs,
      productSlugs,
      planSlugs,
    };

    const url = mode === "create" ? "/api/admin/blog" : `/api/admin/blog/${postId}`;
    const response = await fetch(url, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string>; id?: string };

    if (response.ok && data.ok) {
      router.push("/admin/blog");
      router.refresh();
      return;
    }
    setSaving(false);
    if (data.errors) setErrors(data.errors);
    setMessage(data.message || "Could not save the post.");
  }

  const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120);

  return (
    <form onSubmit={submit} className="space-y-6">
      {message ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p> : null}

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="b-title">Title</label>
            <input id="b-title" className={input} value={title} onChange={(e) => setTitle(e.target.value)} />
            {errors.title ? <p className="mt-1 text-[11px] text-red-600">{errors.title}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="b-slug">Slug</label>
            <div className="flex gap-2">
              <input id="b-slug" className={input} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder={slugify(title)} />
              <button type="button" className={`${btn} shrink-0 border border-line bg-white text-ink`} onClick={() => setSlug(slugify(title))}>Generate</button>
            </div>
            {errors.slug ? <p className="mt-1 text-[11px] text-red-600">{errors.slug}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="b-excerpt">Excerpt</label>
            <textarea id="b-excerpt" rows={2} className={area} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
            {errors.excerpt ? <p className="mt-1 text-[11px] text-red-600">{errors.excerpt}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="b-category">Category</label>
            <input id="b-category" className={input} value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="b-reading">Reading time</label>
            <input id="b-reading" className={input} value={readingTime} onChange={(e) => setReadingTime(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="b-author">Author</label>
            <input id="b-author" className={input} value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="b-status">Status</label>
            <select id="b-status" className={input} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="b-cover">Cover image</label>
            <div className="flex gap-2">
              <input id="b-cover" className={input} value={coverImageUrl} onChange={(e) => setCoverImageUrl(e.target.value)} />
              <label className={`${btn} shrink-0 cursor-pointer border border-line bg-white text-ink`}>
                Upload
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadCover(file); e.target.value = ""; }} />
              </label>
            </div>
          </div>
          <div>
            <label className={labelCls} htmlFor="b-cover-alt">Cover alt</label>
            <input id="b-cover-alt" className={input} value={coverImageAlt} onChange={(e) => setCoverImageAlt(e.target.value)} />
          </div>
          <label className="flex items-end gap-2 pb-2 text-sm text-ink-soft">
            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} /> Featured
          </label>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">Sections</h2>
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => setSections((s) => [...s, { heading: "", body: "", bullets: "" }])}>Add section</button>
        </div>
        <div className="mt-3 space-y-3">
          {sections.map((section, index) => (
            <div key={index} className="rounded-2xl border border-line p-3">
              <input className={`${input} mb-2`} placeholder="Heading (optional)" value={section.heading} onChange={(e) => setSections((s) => s.map((row, i) => (i === index ? { ...row, heading: e.target.value } : row)))} />
              <textarea className={`${area} mb-2`} rows={4} placeholder="Body text (blank line between paragraphs)" value={section.body} onChange={(e) => setSections((s) => s.map((row, i) => (i === index ? { ...row, body: e.target.value } : row)))} />
              <textarea className={area} rows={2} placeholder="Bullets (one per line, optional)" value={section.bullets} onChange={(e) => setSections((s) => s.map((row, i) => (i === index ? { ...row, bullets: e.target.value } : row)))} />
              <div className="mt-2 text-right">
                <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => setSections((s) => s.filter((_, i) => i !== index))}>Remove section</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">FAQs</h2>
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => setFaqs((f) => [...f, { question: "", answer: "" }])}>Add FAQ</button>
        </div>
        <div className="mt-3 space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-2xl border border-line p-3">
              <input className={`${input} mb-2`} placeholder="Question" value={faq.question} onChange={(e) => setFaqs((f) => f.map((row, i) => (i === index ? { ...row, question: e.target.value } : row)))} />
              <textarea className={area} rows={2} placeholder="Answer" value={faq.answer} onChange={(e) => setFaqs((f) => f.map((row, i) => (i === index ? { ...row, answer: e.target.value } : row)))} />
              <div className="mt-2 text-right">
                <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => setFaqs((f) => f.filter((_, i) => i !== index))}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Related products &amp; plans</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <span className={labelCls}>Products</span>
            <div className="max-h-48 overflow-auto rounded-xl border border-line p-2">
              {products.map((product) => (
                <label key={product.slug} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-ink-soft">
                  <input type="checkbox" checked={productSlugs.includes(product.slug)} onChange={() => toggle(productSlugs, setProductSlugs, product.slug)} />
                  {product.name}
                </label>
              ))}
            </div>
          </div>
          <div>
            <span className={labelCls}>Business plans</span>
            <div className="max-h-48 overflow-auto rounded-xl border border-line p-2">
              {plans.map((plan) => (
                <label key={plan.slug} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-ink-soft">
                  <input type="checkbox" checked={planSlugs.includes(plan.slug)} onChange={() => toggle(planSlugs, setPlanSlugs, plan.slug)} />
                  {plan.code} – {plan.name}
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">SEO</h2>
        <div className="mt-3 grid gap-4">
          <div>
            <label className={labelCls} htmlFor="b-seo-title">SEO title</label>
            <input id="b-seo-title" className={input} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="b-seo-desc">SEO description</label>
            <textarea id="b-seo-desc" rows={2} className={area} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center rounded-full bg-brand-600 px-6 text-sm font-semibold text-white disabled:opacity-60">
          {saving ? "Saving…" : mode === "create" ? "Create post" : "Save changes"}
        </button>
        <button type="button" onClick={() => router.push("/admin/blog")} className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink">Cancel</button>
        {mode === "edit" && postId ? (
          <Link href={`/admin/blog/${postId}/preview`} target="_blank" className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-brand-700">Preview</Link>
        ) : null}
      </div>
    </form>
  );
}
