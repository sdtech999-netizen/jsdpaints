"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { plans } from "@/data/plans";
import { site } from "@/data/site";
import { usePublishedCategories } from "@/hooks/usePublishedCategories";
import { cn, formatINR } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const categories = usePublishedCategories();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"products" | "business" | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-brand-900 text-white/80 md:block">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between px-5 text-[11px] font-medium sm:px-6 lg:px-8">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sun-400" aria-hidden="true" />
            JSD Paints &amp; Technologies · Chennai, Tamil Nadu
          </p>
          <div className="flex items-center gap-5">
            <span className="text-white/70">5-year company warranty*</span>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {site.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[76px] lg:px-8">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            <NavLink href="/" active={isActive("/")}>
              Home
            </NavLink>
            <NavLink href="/about" active={isActive("/about")}>
              About Us
            </NavLink>

            <div className="group relative">
              <Link
                href="/products"
                className={cn(
                  "inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-sm font-semibold transition-colors",
                  isActive("/products")
                    ? "text-brand-700"
                    : "text-ink-soft hover:text-brand-700",
                )}
                aria-haspopup="true"
              >
                Products
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="grid grid-cols-[1fr_220px] gap-2 rounded-3xl border border-line bg-white p-3 shadow-card">
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/products?category=${category.slug}`}
                        className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-700"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-col justify-between gap-2 rounded-2xl bg-cloud p-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">
                        Shop by range
                      </p>
                      <Link
                        href="/products?range=economy"
                        className="mt-2 block rounded-xl bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm transition-colors hover:text-brand-700"
                      >
                        Economy range
                      </Link>
                      <Link
                        href="/products?range=premium"
                        className="mt-1.5 block rounded-xl bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm transition-colors hover:text-brand-700"
                      >
                        Premium range
                      </Link>
                    </div>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-700"
                    >
                      View all products
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative">
              <Link
                href="/business-opportunities"
                className={cn(
                  "inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-sm font-semibold transition-colors",
                  isActive("/business-opportunities")
                    ? "text-brand-700"
                    : "text-ink-soft hover:text-brand-700",
                )}
                aria-haspopup="true"
              >
                Business Opportunities
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[420px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="rounded-3xl border border-line bg-white p-2 shadow-card">
                  {plans.map((plan) => (
                    <Link
                      key={plan.slug}
                      href={`/business-opportunities/${plan.slug}`}
                      className="flex items-center justify-between rounded-2xl px-3 py-2.5 transition-colors hover:bg-brand-50"
                    >
                      <span>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-600">
                          {plan.code}
                        </span>
                        <span className="block text-sm font-semibold text-ink">
                          {plan.name}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-ink-soft">
                        {formatINR(plan.headline)}
                      </span>
                    </Link>
                  ))}
                  <Link
                    href="/business-opportunities"
                    className="mt-1 flex items-center gap-1 rounded-2xl bg-cloud px-3 py-2.5 text-xs font-bold text-brand-700"
                  >
                    Compare all plans
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <NavLink href="/gallery" active={isActive("/gallery")}>
              Gallery
            </NavLink>
            <NavLink href="/contact" active={isActive("/contact")}>
              Contact Us
            </NavLink>
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <a
              href={`tel:${site.phones[0].tel}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-brand-700 transition-colors hover:bg-brand-50"
              aria-label={`Call JSD Paints on ${site.phones[0].display}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <Button href="/contact" variant="accent" size="md">
              Enquire Now
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink transition-colors hover:bg-cloud xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={cn(
            "border-t border-line bg-white xl:hidden",
            mobileOpen ? "block" : "hidden",
          )}
        >
          <div className="max-h-[calc(100vh-68px)] overflow-y-auto px-5 py-4 sm:px-6">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              <MobileLink href="/" onClick={() => setMobileOpen(false)}>
                Home
              </MobileLink>
              <MobileLink href="/about" onClick={() => setMobileOpen(false)}>
                About Us
              </MobileLink>

              <MobileAccordion
                label="Products"
                open={mobileSection === "products"}
                onToggle={() =>
                  setMobileSection((current) =>
                    current === "products" ? null : "products",
                  )
                }
                href="/products"
              >
                {categories.map((category) => (
                  <MobileSubLink
                    key={category.slug}
                    href={`/products?category=${category.slug}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {category.name}
                  </MobileSubLink>
                ))}
                <MobileSubLink href="/products" onClick={() => setMobileOpen(false)}>
                  View all products
                </MobileSubLink>
              </MobileAccordion>

              <MobileAccordion
                label="Business Opportunities"
                open={mobileSection === "business"}
                onToggle={() =>
                  setMobileSection((current) =>
                    current === "business" ? null : "business",
                  )
                }
                href="/business-opportunities"
              >
                {plans.map((plan) => (
                  <MobileSubLink
                    key={plan.slug}
                    href={`/business-opportunities/${plan.slug}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {plan.code} – {plan.name}
                  </MobileSubLink>
                ))}
                <MobileSubLink
                  href="/business-opportunities"
                  onClick={() => setMobileOpen(false)}
                >
                  Compare all plans
                </MobileSubLink>
              </MobileAccordion>

              <MobileLink href="/gallery" onClick={() => setMobileOpen(false)}>
                Gallery
              </MobileLink>
              <MobileLink href="/contact" onClick={() => setMobileOpen(false)}>
                Contact Us
              </MobileLink>
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4">
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-ink"
              >
                <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                Call
              </a>
              <a
                href={`https://wa.me/${site.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-600 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <Button
              href="/contact"
              variant="accent"
              size="lg"
              className="mt-2 w-full"
              onClick={() => setMobileOpen(false)}
            >
              Enquire Now
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {site.address.line1}, {site.address.line2}, {site.address.city}
            </p>
          </div>
        </div>
      </header>
    </>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-10 items-center rounded-full px-3.5 text-sm font-semibold transition-colors",
        active ? "text-brand-700" : "text-ink-soft hover:text-brand-700",
      )}
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="border-b border-line/70 py-3 text-[15px] font-semibold text-ink"
    >
      {children}
    </Link>
  );
}

function MobileAccordion({
  label,
  open,
  onToggle,
  href,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line/70">
      <div className="flex items-center">
        <Link
          href={href}
          className="flex-1 py-3 text-[15px] font-semibold text-ink"
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? `Collapse ${label}` : `Expand ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-soft"
        >
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      </div>
      {open ? <div className="pb-3 pl-3">{children}</div> : null}
    </div>
  );
}

function MobileSubLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-soft hover:bg-cloud hover:text-brand-700"
    >
      {children}
    </Link>
  );
}
