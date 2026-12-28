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
    <footer className="ed-footer relative overflow-hidden">
      <div className="ed-stripe" aria-hidden="true" />
      <div aria-hidden="true" className="ed-ring -right-24 -top-24 h-80 w-80 text-white" />
      <div className="ed-container relative py-14 lg:py-20">
        <div className="grid gap-11 lg:grid-cols-[1.2fr_0.75fr_0.9fr_1.1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Decorative paints across economy and premium ranges, together with
              own-brand business opportunities from Jaskan SD Technologies India
              Pvt Ltd.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-white/75">
              <ShieldCheck className="h-4 w-4 text-sun-300" aria-hidden="true" />
              5-year company warranty*
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${settings.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn--whatsapp ed-btn--md"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:${primaryPhone.tel}`}
                className="ed-btn ed-btn--outline-white ed-btn--md"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call us
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sun-300">
              Products
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="text-[13px] text-white/65"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sun-300">
              Business opportunities
            </h2>
            <ul className="mt-4 space-y-2.5">
              {plans.map((plan) => (
                <li key={plan.slug}>
                  <Link
                    href={`/business-opportunities/${plan.slug}`}
                    className="text-[13px] text-white/65"
                  >
                    {plan.code} – {plan.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sun-300">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className="text-[13px] text-white/65">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-[13px] text-white/65">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[13px] text-white/65">
                  Paint Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[13px] text-white/65">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-[13px] text-white/65">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[13px] text-white/65">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/data-deletion" className="text-[13px] text-white/65">
                  Data Deletion
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sun-300">
              Visit / talk to us
            </h2>
            <div className="mt-4 space-y-4 text-[13px] text-white/65">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                <span>
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="mt-1 block text-xs text-white/40">
                    {settings.address.landmark}
                  </span>
                </span>
              </a>
              <div className="space-y-1.5">
                {settings.phones.slice(0, 3).map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center gap-2.5"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                    <span>
                      {phone.display}
                      <span className="ml-1.5 text-[11px] text-white/40">– {phone.label}</span>
                    </span>
                  </a>
                ))}
              </div>
              <p className="flex items-center gap-2.5">
                <Clock3 className="h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                Enquiries welcome during business hours
              </p>
              <a
                href={site.url}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sun-300"
              >
                {siteDomain}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[11px] leading-relaxed text-white/50">
          <strong className="font-semibold text-white/80">Pricing note:</strong>{" "}
          Product prices are based on the supplied JSD price list dated{" "}
          {site.priceListDate}. Business plan investment figures are headline
          brochure prices and are indicative only. All pricing, availability and
          plan scope are subject to a confirmed written quotation. Please contact
          JSD for current pricing. *5-year company warranty is as stated on the
          current price list; confirm product-wise coverage with the team.
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-[11px] text-white/45">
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
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-sun-300">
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
