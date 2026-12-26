function safeExternalUrl(value: string | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

/** Optional verified online store URL. Left empty until JSD supplies one. */
export const onlineStoreUrl = safeExternalUrl(process.env.NEXT_PUBLIC_ONLINE_STORE_URL);
