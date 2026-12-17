"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { plans } from "@/data/plans";
import { site } from "@/data/site";
import { usePublishedCategories } from "@/hooks/usePublishedCategories";
import { cn, formatINR } from "@/lib/utils";

const categoryDots = ["#1673B9", "#E2725B", "#7FA98E", "#2E8B8B", "#7B4E8C", "#F6B943", "#F08A5D", "#0D4A79"];

export function Header() {
  const pathname = usePathname();
  const categories = usePublishedCategories();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"products" | "business" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-navy text-white/75 md:block">
        <div className="ed-container flex h-9 w-full items-center justify-between text-[10px] font-semibold tracking-wide">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sun-400" aria-hidden="true" />
            JSD Paints &amp; Technologies · Chennai, Tamil Nadu
          </p>
          <div className="flex items-center gap-5">
            <span className="hidden text-white/55 lg:inline">Colour Your World. Build Your Future.</span>
            <span className="inline-flex items-center gap-1.5 text-white/70">
              <ShieldCheck className="h-3 w-3 text-sun-300" aria-hidden="true" />
              5-year company warranty*
            </span>
            <a
              href={`https://wa.me/${site.whatsapp.number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 transition-colors hover:text-white sm:flex"
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              WhatsApp
            </a>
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

      <header className={cn("site-header-shell sticky top-0 z-50", scrolled && "is-scrolled")}>
        <div className="ed-container flex h-[72px] w-full items-center justify-between gap-4 lg:h-[84px]">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
            <NavLink href="/" active={isActive("/")}>
              Home
            </NavLink>
            <NavLink href="/about" active={isActive("/about")}>
              About Us
            </NavLink>

            <div className="group relative">
              <Link
                href="/products"
                className={cn("nav-link-ed", isActive("/products") && "is-active")}
                aria-haspopup="true"
              >
                Products
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="nav-panel-ed grid grid-cols-[1fr_242px] gap-3 p-3">
                  <div className="p-1">
                    <p className="ed-eyebrow px-2 text-cobalt">Explore the collection</p>
                    <div className="mt-3 grid grid-cols-2 gap-0.5">
                      {categories.map((category, index) => (
                        <Link
                          key={category.slug}
                          href={`/products?category=${category.slug}`}
                          className="group/item flex items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-[13px] font-bold text-ink-soft transition-colors hover:bg-cream hover:text-cobalt"
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: categoryDots[index % categoryDots.length] }}
                              aria-hidden="true"
                            />
                            {category.name}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover/item:opacity-60"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/products"
                      className="mt-3 inline-flex items-center gap-1.5 border-t border-ink/10 px-2 pt-3 text-[11px] font-extrabold text-cobalt hover:underline"
                    >
                      View all products
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="flex flex-col justify-between rounded-[1.15rem] bg-gradient-to-br from-cobalt to-[#0b3f6b] p-4 text-white">
                    <div>
                      <p className="ed-eyebrow text-[10px] text-white/80">Shop by range</p>
                      <Link
                        href="/products?range=economy"
                        className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5 text-xs font-bold transition-colors hover:bg-white/20"
                      >
                        <span>
                          Economy range
                          <span className="mt-0.5 block text-[10px] font-medium text-white/65">Everyday essentials, 1L–20L</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/products?range=premium"
                        className="mt-2 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2.5 text-xs font-bold transition-colors hover:bg-white/20"
                      >
                        <span>
                          Premium range
                          <span className="mt-0.5 block text-[10px] font-medium text-white/65">Royal Matte &amp; Royal Glossy</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <p className="mt-5 text-[10px] leading-relaxed text-white/65">
                      Colour your world. Build your future.
                      <span className="mt-0.5 block text-white/45">JSD Paints · Chennai</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative">
              <Link
                href="/business-opportunities"
                className={cn("nav-link-ed", isActive("/business-opportunities") && "is-active")}
                aria-haspopup="true"
              >
                Business Opportunities
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[450px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="nav-panel-ed p-2.5">
                  <p className="ed-eyebrow px-2 pb-1 pt-2 text-cobalt">Four routes into paint</p>
                  {plans.map((plan, index) => (
                    <Link
                      key={plan.slug}
                      href={`/business-opportunities/${plan.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-cream"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="h-8 w-1 rounded-full"
                          style={{ backgroundColor: plan.accent || categoryDots[index % categoryDots.length] }}
                          aria-hidden="true"
                        />
                        <span>
                          <span className="block text-[9px] font-extrabold uppercase tracking-[0.16em] text-cobalt">
                            {plan.code}
                          </span>
                          <span className="block text-[13px] font-bold text-ink">{plan.name}</span>
                        </span>
                      </span>
                      <span className="text-[11px] font-extrabold text-ink-soft">{formatINR(plan.headline)}</span>
                    </Link>
                  ))}
                  <Link
                    href="/business-opportunities"
                    className="mt-1.5 flex items-center justify-between rounded-xl bg-cream px-3 py-2.5 text-[11px] font-extrabold text-cobalt"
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
            <NavLink href="/blog" active={isActive("/blog")}>
              Blog
            </NavLink>
            <NavLink href="/contact" active={isActive("/contact")}>
              Contact Us
            </NavLink>
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <a
              href={`https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent("Hello JSD Paints, I would like to make an enquiry.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="header-icon-ed"
              aria-label="Chat with JSD Paints on WhatsApp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="header-icon-ed"
              aria-label={`Call JSD Paints on ${site.phones[0].display}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <Button href="/contact" variant="accent" size="md">
              Enquire Now
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-cream xl:hidden"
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
            "border-t border-ink/10 bg-paper xl:hidden",
            mobileOpen ? "block" : "hidden",
          )}
        >
          <div className="max-h-[calc(100vh-72px)] overflow-y-auto px-5 pb-24 pt-5 sm:px-7">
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
                  setMobileSection((current) => (current === "products" ? null : "products"))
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
                  setMobileSection((current) => (current === "business" ? null : "business"))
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
                <MobileSubLink href="/business-opportunities" onClick={() => setMobileOpen(false)}>
                  Compare all plans
                </MobileSubLink>
              </MobileAccordion>

              <MobileLink href="/gallery" onClick={() => setMobileOpen(false)}>
                Gallery
              </MobileLink>
              <MobileLink href="/blog" onClick={() => setMobileOpen(false)}>
                Blog
              </MobileLink>
              <MobileLink href="/contact" onClick={() => setMobileOpen(false)}>
                Contact Us
              </MobileLink>
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-ink/10 pt-4">
              <a
                href={`tel:${site.phones[0].tel}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/10 bg-white text-sm font-bold text-ink"
              >
                <Phone className="h-4 w-4 text-cobalt" aria-hidden="true" />
                Call
              </a>
              <a
                href={`https://wa.me/${site.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#237575] text-sm font-bold text-white"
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
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-muted">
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
      className={cn("nav-link-ed", active && "is-active")}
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
      className="border-b border-ink/10 py-3.5 font-display text-[1.1rem] font-bold tracking-tight text-ink"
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
    <div className="border-b border-ink/10">
      <div className="flex items-center">
        <Link href={href} className="flex-1 py-3.5 font-display text-[1.1rem] font-bold tracking-tight text-ink">
          {label}
        </Link>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? `Collapse ${label}` : `Expand ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft hover:bg-cream"
        >
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      </div>
      {open ? <div className="pb-3 pl-1">{children}</div> : null}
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
      className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-cream hover:text-cobalt"
    >
      {children}
    </Link>
  );
}
