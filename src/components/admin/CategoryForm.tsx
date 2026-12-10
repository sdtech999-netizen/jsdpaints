"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface ParentOption {
  id: string;
  name: string;
}

export interface CategoryFormInitial {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string | null;
  imageAlt: string | null;
  accent: string | null;
  icon: string | null;
  status: Status;
  sortOrder: number;
  parentId: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}

const ICONS = ["paint-roller", "house", "primer", "droplets", "ceiling", "sparkles", "layers", "shield"];
const input =
  "h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const area =
  "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const labelCls = "mb-1 block text-xs font-semibold text-ink-soft";
const btn = "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold";

export function CategoryForm({
  mode,
  categoryId,
  parents,
  initial,
}: {
  mode: "create" | "edit";
  categoryId?: string;
  parents: ParentOption[];
  initial?: CategoryFormInitial;
}) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [short, setShort] = useState(initial?.short ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [imageUrl, setImageUrl] = useState(initial?.image ?? "");
  const [imageAlt, setImageAlt] = useState(initial?.imageAlt ?? "");
  const [accent, setAccent] = useState(initial?.accent ?? "#1673B9");
  const [icon, setIcon] = useState(initial?.icon ?? "paint-roller");
  const [status, setStatus] = useState<Status>(initial?.status ?? "PUBLISHED");
  const [sortOrder, setSortOrder] = useState(String(initial?.sortOrder ?? 0));
  const [parentId, setParentId] = useState(initial?.parentId ?? "");
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function uploadImage(file: File) {
    setMessage("");
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; asset?: { url: string }; message?: string };
    if (response.ok && data.ok && data.asset) setImageUrl(data.asset.url);
    else setMessage(data.message || "Image upload failed.");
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
      short,
      description,
      imageUrl: imageUrl || null,
      imageAlt: imageAlt || null,
      accent,
      icon,
      status,
      sortOrder: Number(sortOrder) || 0,
      parentId: parentId || null,
      seoTitle,
      seoDescription,
    };

    const url = mode === "create" ? "/api/admin/categories" : `/api/admin/categories/${categoryId}`;
    const response = await fetch(url, {
      method: mode === "create" ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };

    if (response.ok && data.ok) {
      router.push("/admin/categories");
      router.refresh();
      return;
    }
    setSaving(false);
    if (data.errors) setErrors(data.errors);
    setMessage(data.message || "Could not save the category.");
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {message ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p>
      ) : null}

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="c-name">Name</label>
            <input id="c-name" className={input} value={name} onChange={(e) => setName(e.target.value)} />
            {errors.name ? <p className="mt-1 text-[11px] text-red-600">{errors.name}</p> : null}
          </div>
          <div>
            <label className={labelCls} htmlFor="c-slug">Slug</label>
            <input id="c-slug" className={input} value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="category-slug" />
            {errors.slug ? <p className="mt-1 text-[11px] text-red-600">{errors.slug}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="c-short">Short tagline</label>
            <input id="c-short" className={input} value={short} onChange={(e) => setShort(e.target.value)} />
            {errors.short ? <p className="mt-1 text-[11px] text-red-600">{errors.short}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="c-desc">Description</label>
            <textarea id="c-desc" rows={4} className={area} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="c-parent">Parent category</label>
            <select id="c-parent" className={input} value={parentId} onChange={(e) => setParentId(e.target.value)}>
              <option value="">— top level —</option>
              {parents.map((parent) => (
                <option key={parent.id} value={parent.id}>{parent.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="c-status">Status</label>
            <select id="c-status" className={input} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Appearance</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="c-image">Image URL</label>
            <div className="flex gap-2">
              <input id="c-image" className={input} value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
              <label className={`${btn} shrink-0 cursor-pointer border border-line bg-white text-ink`}>
                Upload
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadImage(file); e.target.value = ""; }} />
              </label>
            </div>
          </div>
          <div>
            <label className={labelCls} htmlFor="c-image-alt">Image alt</label>
            <input id="c-image-alt" className={input} value={imageAlt} onChange={(e) => setImageAlt(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="c-icon">Icon</label>
            <select id="c-icon" className={input} value={icon} onChange={(e) => setIcon(e.target.value)}>
              {ICONS.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              Accent
              <input type="color" value={accent || "#1673B9"} onChange={(e) => setAccent(e.target.value)} className="h-8 w-10 rounded border border-line" />
            </label>
            <div>
              <label className={labelCls} htmlFor="c-sort">Sort order</label>
              <input id="c-sort" type="number" className={`${input} w-24`} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">SEO</h2>
        <div className="mt-4 grid gap-4">
          <div>
            <label className={labelCls} htmlFor="c-seo-title">SEO title</label>
            <input id="c-seo-title" className={input} value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
          </div>
          <div>
            <label className={labelCls} htmlFor="c-seo-desc">SEO description</label>
            <textarea id="c-seo-desc" rows={2} className={area} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center rounded-full bg-brand-600 px-6 text-sm font-semibold text-white disabled:opacity-60">
          {saving ? "Saving…" : mode === "create" ? "Create category" : "Save changes"}
        </button>
        <button type="button" onClick={() => router.push("/admin/categories")} className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-ink">Cancel</button>
      </div>
    </form>
  );
}
