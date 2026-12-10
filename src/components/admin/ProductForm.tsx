"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";
type Range = "economy" | "premium" | "none";

export interface CategoryOption {
  id: string;
  slug: string;
  name: string;
}

export interface ProductFormInitial {
  slug: string;
  name: string;
  status: Status;
  range: Range;
  type: string;
  summary: string;
  description: string | null;
  application: string | null;
  accent: string | null;
  isFeatured: boolean;
  priceOnRequest: boolean;
  sortOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
  primaryCategorySlug: string | null;
  categorySlugs: string[];
  packs: { size: string; label: string | null; price: number | null }[];
  benefits: string[];
  specs: { label: string; value: string }[];
  images: { url: string; alt: string | null }[];
}

const input =
  "h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const area =
  "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const labelCls = "mb-1 block text-xs font-semibold text-ink-soft";
const btn = "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function ProductForm({
  mode,
  productId,
  categories,
  initial,
}: {
  mode: "create" | "edit";
  productId?: string;
  categories: CategoryOption[];
  initial?: ProductFormInitial;
}) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [application, setApplication] = useState(initial?.application ?? "");
  const [type, setType] = useState(initial?.type ?? "");
  const [range, setRange] = useState<Range>(initial?.range ?? "economy");
  const [accent, setAccent] = useState(initial?.accent ?? "#1673B9");
  const [status, setStatus] = useState<Status>(initial?.status ?? "DRAFT");
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [priceOnRequest, setPriceOnRequest] = useState(initial?.priceOnRequest ?? false);
  const [sortOrder, setSortOrder] = useState(String(initial?.sortOrder ?? 0));
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [primaryCategorySlug, setPrimaryCategorySlug] = useState(
    initial?.primaryCategorySlug ?? categories[0]?.slug ?? "",
  );
  const [categorySlugs, setCategorySlugs] = useState<string[]>(initial?.categorySlugs ?? []);
  const [packs, setPacks] = useState(
    (initial?.packs ?? [{ size: "1L", label: null, price: null }]).map((p) => ({
      size: p.size,
      label: p.label ?? "",
      price: p.price === null ? "" : String(p.price),
    })),
  );
  const [benefits, setBenefits] = useState<string[]>(initial?.benefits ?? []);
  const [specs, setSpecs] = useState(initial?.specs ?? []);
  const [images, setImages] = useState<{ url: string; alt: string }[]>(
    (initial?.images ?? []).map((image) => ({ url: image.url, alt: image.alt ?? "" })),
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function toggleCategory(value: string) {
    setCategorySlugs((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );
  }

  async function uploadImage(file: File) {
    setMessage("");
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; asset?: { url: string }; message?: string };
    if (response.ok && data.ok && data.asset) {
      setImages((current) => [...current, { url: data.asset!.url, alt: "" }]);
    } else {
      setMessage(data.message || "Image upload failed.");
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage("");
    setErrors({});

    const payload = {
      name,
      slug,
      summary,
      description,
      application,
      type,
      range,
      accent,
      status,
      isFeatured,
      priceOnRequest,
      sortOrder: Number(sortOrder) || 0,
      seoTitle,
      seoDescription,
      primaryCategorySlug: primaryCategorySlug || null,
      categorySlugs,
      packs: packs
        .filter((pack) => pack.size.trim())
        .map((pack) => ({ size: pack.size.trim(), label: pack.label.trim() || null, price: pack.price === "" ? null : Number(pack.price) })),
      benefits: benefits.map((b) => b.trim()).filter(Boolean),
      specs: specs.map((s) => ({ label: s.label.trim(), value: s.value.trim() })).filter((s) => s.label && s.value),
      images: images.filter((image) => image.url.trim()).map((image) => ({ url: image.url.trim(), alt: image.alt.trim() || null })),
    };

    const url = mode === "create" ? "/api/admin/products" : `/api/admin/products/${productId}`;
    const response = await fetch(url, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
      errors?: Record<string, string>;
    };

    if (response.ok && data.ok) {
      router.push("/admin/products");
      router.refresh();
      return;
    }

    setSaving(false);
    if (data.errors) setErrors(data.errors);
    setMessage(data.message || "Could not save the product.");
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {message ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {message}
        </p>
      ) : null}

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Basics</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="p-name">Name</label>
            <input id="p-name" className={input} value={name} onChange={(e) => setName(e.target.value)} />
            {errors.name ? <p className="mt-1 text-[11px] text-red-600">{errors.name}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="p-slug">Slug</label>
            <div className="flex gap-2">
              <input id="p-slug" className={input} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder={slugify(name) || "product-slug"} />
              <button type="button" className={`${btn} shrink-0 border border-line bg-white text-ink`} onClick={() => setSlug(slugify(name))}>
                Generate
              </button>
            </div>
            {errors.slug ? <p className="mt-1 text-[11px] text-red-600">{errors.slug}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="p-type">Type</label>
            <input id="p-type" className={input} value={type} onChange={(e) => setType(e.target.value)} />
            {errors.type ? <p className="mt-1 text-[11px] text-red-600">{errors.type}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="p-range">Range</label>
            <select id="p-range" className={input} value={range} onChange={(e) => setRange(e.target.value as Range)}>
              <option value="economy">Economy</option>
              <option value="premium">Premium</option>
              <option value="none">Enquire only</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="p-summary">Summary</label>
            <textarea id="p-summary" rows={2} className={area} value={summary} onChange={(e) => setSummary(e.target.value)} />
            {errors.summary ? <p className="mt-1 text-[11px] text-red-600">{errors.summary}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="p-desc">Full description (optional)</label>
            <textarea id="p-desc" rows={4} className={area} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="p-app">Application instructions (optional)</label>
            <textarea id="p-app" rows={3} className={area} value={application} onChange={(e) => setApplication(e.target.value)} />
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Categories</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="p-primary">Primary category</label>
            <select id="p-primary" className={input} value={primaryCategorySlug} onChange={(e) => setPrimaryCategorySlug(e.target.value)}>
              <option value="">— none —</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>{category.name}</option>
              ))}
            </select>
          </div>
          <div>
            <span className={labelCls}>Also listed in</span>
            <div className="max-h-40 overflow-auto rounded-xl border border-line p-2">
              {categories.map((category) => (
                <label key={category.id} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm text-ink-soft">
                  <input type="checkbox" checked={categorySlugs.includes(category.slug)} onChange={() => toggleCategory(category.slug)} />
                  {category.name}
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">Packs &amp; prices</h2>
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => setPacks((p) => [...p, { size: "", label: "", price: "" }])}>Add pack</button>
        </div>
        {errors.packs ? <p className="mt-1 text-[11px] text-red-600">{errors.packs}</p> : null}
        <div className="mt-3 space-y-2">
          {packs.map((pack, index) => (
            <div key={index} className="flex flex-wrap items-center gap-2">
              <input className={`${input} w-28`} placeholder="Size e.g. 4L" value={pack.size} onChange={(e) => setPacks((p) => p.map((row, i) => (i === index ? { ...row, size: e.target.value } : row)))} />
              <input className={`${input} w-40`} placeholder="Label (optional)" value={pack.label} onChange={(e) => setPacks((p) => p.map((row, i) => (i === index ? { ...row, label: e.target.value } : row)))} />
              <input className={`${input} w-32`} type="number" min="0" placeholder="Price ₹ (blank = on request)" value={pack.price} onChange={(e) => setPacks((p) => p.map((row, i) => (i === index ? { ...row, price: e.target.value } : row)))} />
              <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => setPacks((p) => p.filter((_, i) => i !== index))}>Remove</button>
            </div>
          ))}
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
          <input type="checkbox" checked={priceOnRequest} onChange={(e) => setPriceOnRequest(e.target.checked)} /> Price on request
        </label>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">Benefits</h2>
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => setBenefits((b) => [...b, ""])}>Add benefit</button>
        </div>
        <div className="mt-3 space-y-2">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-2">
              <input className={input} value={benefit} onChange={(e) => setBenefits((b) => b.map((row, i) => (i === index ? e.target.value : row)))} />
              <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => setBenefits((b) => b.filter((_, i) => i !== index))}>Remove</button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">Specifications</h2>
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => setSpecs((s) => [...s, { label: "", value: "" }])}>Add spec</button>
        </div>
        <div className="mt-3 space-y-2">
          {specs.map((spec, index) => (
            <div key={index} className="flex flex-wrap gap-2">
              <input className={`${input} sm:w-48`} placeholder="Label" value={spec.label} onChange={(e) => setSpecs((s) => s.map((row, i) => (i === index ? { ...row, label: e.target.value } : row)))} />
              <input className={`${input} flex-1`} placeholder="Value" value={spec.value} onChange={(e) => setSpecs((s) => s.map((row, i) => (i === index ? { ...row, value: e.target.value } : row)))} />
              <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => setSpecs((s) => s.filter((_, i) => i !== index))}>Remove</button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">Images</h2>
          <div className="flex items-center gap-2">
            <label className={`${btn} cursor-pointer border border-line bg-white text-ink`}>
              Upload
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadImage(file); e.target.value = ""; }} />
            </label>
            <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => setImages((imgs) => [...imgs, { url: "", alt: "" }])}>Add URL</button>
          </div>
        </div>
        <p className="mt-1 text-[11px] text-ink-muted">The first image is the primary image.</p>
        <div className="mt-3 space-y-2">
          {images.map((image, index) => (
            <div key={index} className="flex flex-wrap items-center gap-2">
              {image.url ? <img src={image.url} alt="" className="h-12 w-12 rounded-lg border border-line object-cover" /> : null}
              <input className={`${input} flex-1`} placeholder="Image URL" value={image.url} onChange={(e) => setImages((imgs) => imgs.map((row, i) => (i === index ? { ...row, url: e.target.value } : row)))} />
              <input className={`${input} w-44`} placeholder="Alt text" value={image.alt} onChange={(e) => setImages((imgs) => imgs.map((row, i) => (i === index ? { ...row, alt: e.target.value } : row)))} />
              <div className="flex gap-1">
                <button type="button" className={`${btn} border border-line bg-white text-ink`} disabled={index === 0} onClick={() => setImages((imgs) => { const next = [...imgs]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; return next; })}>↑</button>
                <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => setImages((imgs) => imgs.filter((_, i) => i !== index))}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">SEO &amp; publishing</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="p-seo-title">SEO title</label>
            <input id="p-seo-title" className={input} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="p-status">Status</label>
            <select id="p-status" className={input} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="p-seo-desc">SEO description</label>
            <textarea id="p-seo-desc" rows={2} className={area} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="p-sort">Sort order</label>
            <input id="p-sort" type="number" className={input} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} />
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-2 text-sm text-ink-soft"><input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} /> Featured</label>
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              Accent
              <input type="color" value={accent || "#1673B9"} onChange={(e) => setAccent(e.target.value)} className="h-8 w-10 rounded border border-line" />
            </label>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center rounded-full bg-brand-600 px-6 text-sm font-semibold text-white disabled:opacity-60">
          {saving ? "Saving…" : mode === "create" ? "Create product" : "Save changes"}
        </button>
        <button type="button" onClick={() => router.push("/admin/products")} className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink">Cancel</button>
      </div>
    </form>
  );
}
