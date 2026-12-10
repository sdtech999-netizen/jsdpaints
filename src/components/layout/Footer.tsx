"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { plans } from "@/data/plans";
import { site, siteDomain } from "@/data/site";
import { usePublishedCategories } from "@/hooks/usePublishedCategories";
import { usePublicSettings } from "@/hooks/usePublicSettings";

export function Footer() {
  const categories = usePublishedCategories();
  const settings = usePublicSettings();
  const primaryPhone = settings.phones[0] ?? site.phones[0];
  const addressLines = [
    settings.address.line1,
    settings.address.line2,
    `${settings.address.city} – ${settings.address.pincode}, ${settings.address.state}`,
    settings.address.country,
  ];
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address.mapQuery)}`;
  return (
    <footer className="border-t border-line bg-cloud">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
              Decorative paints across economy and premium ranges, together with
              own-brand business opportunities from Jaskan SD Technologies India
              Pvt Ltd.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-[11px] font-semibold text-ink-soft">
              <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" />
              5-year company warranty*
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${settings.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-emerald-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:${primaryPhone.tel}`}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-xs font-semibold text-ink transition-colors hover:border-brand-200 hover:text-brand-700"
              >
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                Call us
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Products
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="text-sm text-ink-soft transition-colors hover:text-brand-700"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Business opportunities
            </h2>
            <ul className="mt-4 space-y-2.5">
              {plans.map((plan) => (
                <li key={plan.slug}>
                  <Link
                    href={`/business-opportunities/${plan.slug}`}
                    className="group flex items-start gap-1 text-sm text-ink-soft transition-colors hover:text-brand-700"
                  >
                    <span>
                      {plan.code} – {plan.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className="text-sm text-ink-soft hover:text-brand-700">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-sm text-ink-soft hover:text-brand-700">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-ink-soft hover:text-brand-700">
                  Paint Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ink-soft hover:text-brand-700">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-sm text-ink-soft hover:text-brand-700">
                  Privacy notice
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Contact
            </h2>
            <div className="mt-4 space-y-4 text-sm text-ink-soft">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-brand-700"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span>
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="mt-1 block text-xs text-ink-muted">
                    {settings.address.landmark}
                  </span>
                </span>
              </a>
              <div className="space-y-1.5">
                {settings.phones.slice(0, 3).map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-brand-700"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                    <span>
                      {phone.display}
                      <span className="ml-1.5 text-[11px] text-ink-muted">
                        · {phone.label}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
              <p className="flex items-center gap-2.5 text-sm">
                <Clock3 className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                Enquiries welcome during business hours
              </p>
              <a
                href={site.url}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700"
              >
                {siteDomain}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-white p-4 text-[11px] leading-relaxed text-ink-muted">
          <strong className="font-semibold text-ink">Pricing note:</strong>{" "}
          Product prices are based on the supplied JSD price list dated{" "}
          {site.priceListDate}. Business plan investment figures are headline
          brochure prices and are indicative only. All pricing, availability and
          plan scope are subject to a confirmed written quotation. Please contact
          JSD for current pricing. *5-year company warranty is as stated on the
          current price list; confirm product-wise coverage with the team.
        </div>

        <div className="mt-8 border-t border-line pt-6 text-xs text-ink-muted">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>GST: {site.gst}</span>
              <span>CIN: {site.cin}</span>
            </p>
          </div>
          {settings.social.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-4">
              {settings.social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-700 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
