"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { PublicSettings } from "@/lib/catalog/settings";

const input = "h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const area = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100";
const labelCls = "mb-1 block text-xs font-semibold text-ink-soft";
const btn = "inline-flex h-9 items-center justify-center rounded-full px-3 text-xs font-semibold";

export function SettingsForm({ initial }: { initial: PublicSettings }) {
  const router = useRouter();
  const [settings, setSettings] = useState<PublicSettings>(initial);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const patch = (changes: Partial<PublicSettings>) => setSettings((current) => ({ ...current, ...changes }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage("");
    setSaved(false);
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    setSaving(false);
    if (response.ok && data.ok) {
      setSaved(true);
      router.refresh();
    } else {
      setMessage(data.message || "Could not save settings.");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {message ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p> : null}
      {saved ? <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">Settings saved.</p> : null}

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Website</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="s-name">Website name</label>
            <input id="s-name" className={input} value={settings.name} onChange={(e) => patch({ name: e.target.value })} />
          </div>
          <div>
            <label className={labelCls} htmlFor="s-tagline">Tagline</label>
            <input id="s-tagline" className={input} value={settings.tagline} onChange={(e) => patch({ tagline: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="s-desc">Description</label>
            <textarea id="s-desc" rows={2} className={area} value={settings.description} onChange={(e) => patch({ description: e.target.value })} />
          </div>
          <div>
            <label className={labelCls} htmlFor="s-email">Email</label>
            <input id="s-email" type="email" className={input} value={settings.email ?? ""} onChange={(e) => patch({ email: e.target.value || null })} />
          </div>
          <div>
            <label className={labelCls} htmlFor="s-seo-title">SEO title</label>
            <input id="s-seo-title" className={input} value={settings.seo.title} onChange={(e) => patch({ seo: { ...settings.seo, title: e.target.value } })} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="s-seo-desc">SEO description</label>
            <textarea id="s-seo-desc" rows={2} className={area} value={settings.seo.description} onChange={(e) => patch({ seo: { ...settings.seo, description: e.target.value } })} />
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Phones &amp; WhatsApp</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="s-wa-number">WhatsApp number (digits, with country code)</label>
            <input id="s-wa-number" className={input} value={settings.whatsapp.number} onChange={(e) => patch({ whatsapp: { ...settings.whatsapp, number: e.target.value } })} />
          </div>
          <div>
            <label className={labelCls} htmlFor="s-wa-display">WhatsApp display</label>
            <input id="s-wa-display" className={input} value={settings.whatsapp.display} onChange={(e) => patch({ whatsapp: { ...settings.whatsapp, display: e.target.value } })} />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {settings.phones.map((phone, index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
              <input className={input} placeholder="Label" value={phone.label} onChange={(e) => patch({ phones: settings.phones.map((p, i) => (i === index ? { ...p, label: e.target.value } : p)) })} />
              <input className={input} placeholder="Display" value={phone.display} onChange={(e) => patch({ phones: settings.phones.map((p, i) => (i === index ? { ...p, display: e.target.value } : p)) })} />
              <input className={input} placeholder="tel: value" value={phone.tel} onChange={(e) => patch({ phones: settings.phones.map((p, i) => (i === index ? { ...p, tel: e.target.value } : p)) })} />
              <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => patch({ phones: settings.phones.filter((_, i) => i !== index) })}>Remove</button>
            </div>
          ))}
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => patch({ phones: [...settings.phones, { label: "Sales", display: "", tel: "" }] })}>Add phone</button>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Address</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {(["line1", "line2", "landmark", "city", "state", "pincode"] as const).map((field) => (
            <div key={field}>
              <label className={labelCls} htmlFor={`s-addr-${field}`}>{field}</label>
              <input id={`s-addr-${field}`} className={input} value={settings.address[field]} onChange={(e) => patch({ address: { ...settings.address, [field]: e.target.value } })} />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-ink">Social links</h2>
        <div className="mt-3 space-y-2">
          {settings.social.map((item, index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
              <input className={input} placeholder="Label" value={item.label} onChange={(e) => patch({ social: settings.social.map((s, i) => (i === index ? { ...s, label: e.target.value } : s)) })} />
              <input className={input} placeholder="https://…" value={item.href} onChange={(e) => patch({ social: settings.social.map((s, i) => (i === index ? { ...s, href: e.target.value } : s)) })} />
              <button type="button" className={`${btn} border border-red-200 bg-white text-red-700`} onClick={() => patch({ social: settings.social.filter((_, i) => i !== index) })}>Remove</button>
            </div>
          ))}
          <button type="button" className={`${btn} border border-line bg-white text-ink`} onClick={() => patch({ social: [...settings.social, { label: "", href: "" }] })}>Add social link</button>
        </div>
      </section>

      <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center rounded-full bg-brand-600 px-6 text-sm font-semibold text-white disabled:opacity-60">
        {saving ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
