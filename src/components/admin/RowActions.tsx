"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

const btn = "inline-flex h-8 items-center justify-center rounded-full px-2.5 text-[11px] font-semibold disabled:opacity-50";

async function call(url: string, method: string, body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  return { ok: response.ok, data: (await response.json().catch(() => ({}))) as { message?: string } };
}

export function ProductRowActions({
  id,
  name,
  status,
  isFeatured,
}: {
  id: string;
  name: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(action: string, confirmMessage?: string) {
    if (confirmMessage && !window.confirm(confirmMessage)) return;
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/products/${id}`, "PATCH", { action });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Action failed.");
    else startTransition(() => router.refresh());
  }

  async function remove() {
    if (!window.confirm(`Permanently delete "${name}"? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/products/${id}`, "DELETE", { confirm: true });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Delete failed.");
    else startTransition(() => router.refresh());
  }

  const disabled = busy || pending;
  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {status === "PUBLISHED" ? (
        <button type="button" disabled={disabled} className={`${btn} border border-line bg-white text-ink`} onClick={() => run("draft")}>Unpublish</button>
      ) : (
        <button type="button" disabled={disabled} className={`${btn} bg-emerald-600 text-white`} onClick={() => run("publish")}>Publish</button>
      )}
      <button type="button" disabled={disabled} className={`${btn} border border-line bg-white text-ink`} onClick={() => run(isFeatured ? "unfeature" : "feature")}>
        {isFeatured ? "Unfeature" : "Feature"}
      </button>
      <button type="button" disabled={disabled} className={`${btn} border border-red-200 bg-white text-red-700`} onClick={remove}>Delete</button>
      {error ? <span className="text-[11px] text-red-600">{error}</span> : null}
    </div>
  );
}

export function CategoryRowActions({
  id,
  name,
  status,
}: {
  id: string;
  name: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(action: string) {
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/categories/${id}`, "PATCH", { action });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Action failed.");
    else startTransition(() => router.refresh());
  }

  async function remove() {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/categories/${id}`, "DELETE", { confirm: true });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Delete failed.");
    else startTransition(() => router.refresh());
  }

  const disabled = busy || pending;
  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {status === "PUBLISHED" ? (
        <button type="button" disabled={disabled} className={`${btn} border border-line bg-white text-ink`} onClick={() => run("draft")}>Unpublish</button>
      ) : (
        <button type="button" disabled={disabled} className={`${btn} bg-emerald-600 text-white`} onClick={() => run("publish")}>Publish</button>
      )}
      <button type="button" disabled={disabled} className={`${btn} border border-red-200 bg-white text-red-700`} onClick={remove}>Delete</button>
      {error ? <span className="text-[11px] text-red-600">{error}</span> : null}
    </div>
  );
}

export function BlogRowActions({
  id,
  name,
  status,
}: {
  id: string;
  name: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(action: string) {
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/blog/${id}`, "PATCH", { action });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Action failed.");
    else startTransition(() => router.refresh());
  }

  async function remove() {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/blog/${id}`, "DELETE", { confirm: true });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Delete failed.");
    else startTransition(() => router.refresh());
  }

  const disabled = busy || pending;
  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {status === "PUBLISHED" ? (
        <button type="button" disabled={disabled} className={`${btn} border border-line bg-white text-ink`} onClick={() => run("draft")}>Unpublish</button>
      ) : (
        <button type="button" disabled={disabled} className={`${btn} bg-emerald-600 text-white`} onClick={() => run("publish")}>Publish</button>
      )}
      <button type="button" disabled={disabled} className={`${btn} border border-red-200 bg-white text-red-700`} onClick={remove}>Delete</button>
      {error ? <span className="text-[11px] text-red-600">{error}</span> : null}
    </div>
  );
}

export function PageRowActions({
  id,
  name,
  status,
}: {
  id: string;
  name: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(action: string) {
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/pages/${id}`, "PATCH", { action });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Action failed.");
    else startTransition(() => router.refresh());
  }

  async function remove() {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    const result = await call(`/api/admin/pages/${id}`, "DELETE", { confirm: true });
    setBusy(false);
    if (!result.ok) setError(result.data.message || "Delete failed.");
    else startTransition(() => router.refresh());
  }

  const disabled = busy || pending;
  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {status === "PUBLISHED" ? (
        <button type="button" disabled={disabled} className={`${btn} border border-line bg-white text-ink`} onClick={() => run("draft")}>Unpublish</button>
      ) : (
        <button type="button" disabled={disabled} className={`${btn} bg-emerald-600 text-white`} onClick={() => run("publish")}>Publish</button>
      )}
      <button type="button" disabled={disabled} className={`${btn} border border-red-200 bg-white text-red-700`} onClick={remove}>Delete</button>
      {error ? <span className="text-[11px] text-red-600">{error}</span> : null}
    </div>
  );
}
