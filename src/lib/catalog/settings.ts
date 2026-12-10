/** Server-only site settings, stored as a single SiteSetting row. */
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/server/prisma";
import { cleanText } from "@/lib/leads/schema";
import { site } from "@/data/site";
import { safeDbRead } from "./errors";

export interface PhoneSetting {
  label: string;
  display: string;
  tel: string;
  whatsapp?: boolean;
}

export interface SocialSetting {
  label: string;
  href: string;
}

export interface AddressSetting {
  line1: string;
  line2: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  mapQuery: string;
}

export interface PublicSettings {
  name: string;
  tagline: string;
  description: string;
  email: string | null;
  phones: PhoneSetting[];
  whatsapp: { number: string; display: string };
  address: AddressSetting;
  social: SocialSetting[];
  seo: { title: string; description: string };
}

const KEY = "site";

function defaults(): PublicSettings {
  return {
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
}

function str(value: unknown, max: number): string {
  return cleanText(value, max);
}

function safeHref(value: unknown): string | null {
  const href = typeof value === "string" ? value.trim() : "";
  if (/^https?:\/\//i.test(href)) return href.slice(0, 300);
  if (href.startsWith("mailto:")) return href.slice(0, 300);
  return null;
}

export async function getStoredSettings(): Promise<PublicSettings | null> {
  const row = await prisma.siteSetting.findUnique({ where: { key: KEY } });
  if (!row) return null;
  return normalizeSettings(row.value);
}

export async function getPublicSettings(): Promise<PublicSettings> {
  return safeDbRead(
    "settings.public",
    async () => (await getStoredSettings()) ?? defaults(),
    () => defaults(),
  );
}

export function normalizeSettings(raw: unknown): PublicSettings {
  const base = defaults();
  const input = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};

  const phones = Array.isArray(input.phones)
    ? input.phones
        .map((phone) => {
          const record = (phone ?? {}) as Record<string, unknown>;
          const display = str(record.display, 40);
          const tel = str(record.tel, 40);
          if (!display || !tel) return null;
          return { label: str(record.label, 40) || "Sales", display, tel, whatsapp: record.whatsapp === true } as PhoneSetting;
        })
        .filter((phone): phone is PhoneSetting => phone !== null)
        .slice(0, 8)
    : base.phones;

  const social = Array.isArray(input.social)
    ? input.social
        .map((item) => {
          const record = (item ?? {}) as Record<string, unknown>;
          const label = str(record.label, 40);
          const href = safeHref(record.href);
          return label && href ? { label, href } : null;
        })
        .filter((item): item is SocialSetting => item !== null)
        .slice(0, 10)
    : base.social;

  const whatsappRaw = input.whatsapp && typeof input.whatsapp === "object" ? (input.whatsapp as Record<string, unknown>) : {};
  const addressRaw = input.address && typeof input.address === "object" ? (input.address as Record<string, unknown>) : {};
  const seoRaw = input.seo && typeof input.seo === "object" ? (input.seo as Record<string, unknown>) : {};

  const whatsappNumber = str(whatsappRaw.number, 20).replace(/\D/g, "") || base.whatsapp.number;

  return {
    name: str(input.name, 120) || base.name,
    tagline: str(input.tagline, 200) || base.tagline,
    description: str(input.description, 400) || base.description,
    email: str(input.email, 120) || null,
    phones: phones.length ? phones : base.phones,
    whatsapp: { number: whatsappNumber, display: str(whatsappRaw.display, 40) || `+${whatsappNumber}` },
    address: {
      line1: str(addressRaw.line1, 120) || base.address.line1,
      line2: str(addressRaw.line2, 120) || base.address.line2,
      landmark: str(addressRaw.landmark, 120) || base.address.landmark,
      city: str(addressRaw.city, 80) || base.address.city,
      state: str(addressRaw.state, 80) || base.address.state,
      pincode: str(addressRaw.pincode, 20) || base.address.pincode,
      country: str(addressRaw.country, 80) || base.address.country,
      mapQuery: str(addressRaw.mapQuery, 300) || base.address.mapQuery,
    },
    social,
    seo: {
      title: str(seoRaw.title, 160) || base.seo.title,
      description: str(seoRaw.description, 320) || base.seo.description,
    },
  };
}

export async function saveSettings(raw: unknown): Promise<PublicSettings> {
  const settings = normalizeSettings(raw);
  const value = settings as unknown as Prisma.InputJsonValue;
  await prisma.siteSetting.upsert({
    where: { key: KEY },
    update: { value },
    create: { key: KEY, value },
  });
  return settings;
}
