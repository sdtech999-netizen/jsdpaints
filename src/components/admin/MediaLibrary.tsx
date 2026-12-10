"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export interface MediaAssetView {
  id: string;
  url: string;
  alt: string | null;
  mime: string;
  sizeBytes: number | null;
  createdAt: string;
}

const input =
  "h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const btn = "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold";

export function MediaLibrary({ assets }: { assets: MediaAssetView[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState("");

  async function upload(file: File, alt: string) {
    setUploading(true);
    setMessage("");
    const form = new FormData();
    form.append("file", file);
    if (alt) form.append("alt", alt);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    setUploading(false);
    if (response.ok && data.ok) router.refresh();
    else setMessage(data.message || "Upload failed.");
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this image? It must not be in use.")) return;
    const response = await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    if (response.ok && data.ok) router.refresh();
    else setMessage(data.message || "Delete failed.");
  }

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setMessage("Could not copy to clipboard.");
    }
  }

  return (
    <div className="space-y-6">
      {message ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p> : null}

      <form
        className="rounded-3xl border border-line bg-white p-5 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget as HTMLFormElement;
          const fileInput = form.elements.namedItem("file") as HTMLInputElement | null;
          const altInput = form.elements.namedItem("alt") as HTMLInputElement | null;
          const file = fileInput?.files?.[0];
          if (file) void upload(file, altInput?.value ?? "");
          form.reset();
        }}
      >
        <h2 className="text-sm font-bold text-ink">Upload image</h2>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input name="file" type="file" accept="image/*" required className="block w-full text-sm text-ink-soft" />
          <input name="alt" placeholder="Alt text (optional)" className={input} />
          <button type="submit" disabled={uploading} className={`${btn} shrink-0 bg-brand-600 text-white disabled:opacity-60`}>
            {uploading ? "Uploading…" : "Upload"}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-ink-muted">JPG, PNG, WebP, AVIF or GIF · max 6 MB.</p>
      </form>

      {assets.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line bg-white px-6 py-12 text-center text-sm text-ink-soft">No media yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {assets.map((asset) => (
            <div key={asset.id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              <img src={asset.url} alt={asset.alt ?? ""} className="h-32 w-full object-cover" />
              <div className="space-y-2 p-3">
                <p className="truncate text-[11px] text-ink-soft" title={asset.url}>{asset.url}</p>
                <div className="flex flex-wrap gap-1">
                  <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => copy(asset.url)}>
                    {copied === asset.url ? "Copied" : "Copy URL"}
                  </button>
                  <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => remove(asset.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
