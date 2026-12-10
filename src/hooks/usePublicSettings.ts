"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

export interface SiteSettingsView {
  name: string;
  tagline: string;
  description: string;
  email: string | null;
  phones: { label: string; display: string; tel: string; whatsapp?: boolean }[];
  whatsapp: { number: string; display: string };
  address: {
    line1: string;
    line2: string;
    landmark: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    mapQuery: string;
  };
  social: { label: string; href: string }[];
  seo: { title: string; description: string };
}

const fallback: SiteSettingsView = {
  name: site.name,
  tagline: site.tagline,
  description: site.description,
  email: site.email ?? null,
  phones: site.phones.map((phone) => ({ ...phone })),
  whatsapp: { ...site.whatsapp },
  address: { ...site.address },
  social: site.social.map((item) => ({ ...item })),
  seo: {
    title: "JSD Paints & Technologies | Colour Your World. Build Your Future.",
    description: site.description,
  },
};

let cache: SiteSettingsView | null = null;
let inflight: Promise<SiteSettingsView> | null = null;

async function load(): Promise<SiteSettingsView> {
  if (cache) return cache;
  if (!inflight) {
    inflight = fetch("/api/settings")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Partial<SiteSettingsView> | null) => {
        cache = data ? ({ ...fallback, ...data } as SiteSettingsView) : fallback;
        return cache;
      })
      .catch(() => fallback)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/** Public site settings (contact, social, SEO) with static fallback. */
export function usePublicSettings(): SiteSettingsView {
  const [settings, setSettings] = useState<SiteSettingsView>(fallback);
  useEffect(() => {
    let active = true;
    load().then((value) => {
      if (active) setSettings(value);
    });
    return () => {
      active = false;
    };
  }, []);
  return settings;
}
