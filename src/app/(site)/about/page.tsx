import type { Metadata } from "next";

import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Factory,
  Handshake,
  MapPin,
  Palette,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";
import { site, fullAddress, googleMapsUrl } from "@/data/site";
import { siteImages } from "@/data/siteImages";

export const metadata: Metadata = {
  title: "About Us — JSD Paints & Jaskan SD Technologies",
  description:
    "Learn about JSD Paints, the decorative paint brand of Jaskan SD Technologies India Pvt Ltd — a Chennai company established in 2013 and incorporated in 2020, serving customers with paints, industrial products and business support.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About JSD Paints",
    description:
      "The story, capabilities and values behind JSD Paints and Jaskan SD Technologies India Pvt Ltd.",
    url: "/about",
  },
};

const facts = [
  { label: "Established", value: "2013", note: "Originally as SD Technologies, Chennai" },
  { label: "Incorporated", value: "2020", note: "Jaskan SD Technologies India Pvt Ltd" },
  { label: "GST", value: site.gst, note: "Registered in Tamil Nadu" },
  { label: "CIN", value: site.cin, note: "Ministry of Corporate Affairs" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    text: "Indicative prices are labelled as indicative. Business plan totals are shown even when the brochure figures differ.",
  },
  {
    icon: BadgeCheck,
    title: "Product focus",
    text: "A readable catalogue organised by surface and job, with economy and premium options clearly separated.",
  },
  {
    icon: Handshake,
    title: "Practical support",
    text: "Enquiry routes for customers, painters, dealers, distributors and own-brand entrepreneurs.",
  },
  {
    icon: Users,
    title: "Customer-first",
    text: "The first step is always a conversation about the requirement, not an instant sale.",
  },
];

const timeline = [
  {
    year: "2013",
    title: "SD Technologies begins in Chennai",
    text: "The business starts as SD Technologies, building experience in industrial inks, coding printers and related products.",
  },
  {
    year: "2020",
    title: "Incorporated as Jaskan SD Technologies India Pvt Ltd",
    text: "The company is formally incorporated in October 2020 and continues to serve customers across India and international markets.",
  },
  {
    year: "Today",
    title: "JSD Paints and business plans",
    text: "The decorative paint range is presented under JSD Paints, with economy and premium categories and four own-brand business plans.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cloud to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sun-200/30 blur-3xl" />
        <Container className="relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                About JSD Paints
              </span>
              <h1 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                A Chennai paint brand with an industrial backbone.
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
                JSD Paints is the decorative paint brand of Jaskan SD Technologies
                India Pvt Ltd. We combine a customer-facing paint range with the
                company&apos;s established experience in industrial products,
                supply and technical support.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                  <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  Vyasarpadi, Chennai
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                  <Palette className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  8 paint categories
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                  <Factory className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  Own-brand routes
                </span>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-cloud shadow-card">
              <SafeImage
                src={siteImages.about.shop.src}
                alt={siteImages.about.shop.alt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                JSD Paints · Vyasarpadi
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-line bg-[#F9FBFD] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                  {fact.label}
                </p>
                <p className="mt-1.5 break-words font-display text-lg font-extrabold text-ink">
                  {fact.value}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                  {fact.note}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section bg-white">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-cloud shadow-card">
              <SafeImage
                src={siteImages.about.team.src}
                alt={siteImages.about.team.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 44vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 rounded-2xl border border-line bg-white p-4 shadow-card sm:-right-6">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-600">
                Company origin
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-ink">2013</p>
              <p className="mt-0.5 text-[10px] text-ink-muted">Chennai, Tamil Nadu</p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  Built from an industrial business,{" "}
                  <span className="text-brand-600">focused on paint.</span>
                </>
              }
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
              <p>
                Jaskan SD Technologies was originally established as SD
                Technologies in Chennai in 2013 and formally incorporated under its
                current name in October 2020. Its wider portfolio includes
                industrial inks, batch-coding printers, consumables, spares and
                industrial chemicals.
              </p>
              <p>
                JSD Paints brings that supply and technical experience into the
                decorative paint market. The range is organised around the way
                customers actually buy: by surface, by job and by budget. Economy
                and premium products sit side by side, without hiding the
                difference.
              </p>
              <p>
                Alongside the products, the company offers four business routes for
                entrepreneurs — from a starter model to a paint manufacturing unit.
                The approach is deliberately transparent: headline figures are
                labelled, scope is confirmed in writing, and no profit or payback
                is guaranteed.
              </p>
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {[
                "Decorative paints and primers",
                "Industrial inks and printers",
                "Dealer and distribution enquiries",
                "Own-brand business plans",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[#F7FAFD]">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title="Simple principles, clearly stated."
            description="These are the standards we apply to the website and the way we present products and business plans."
            align="center"
            className="mx-auto max-w-2xl"
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-sm font-bold text-ink">{value.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <SectionHeading
            eyebrow="Milestones"
            title="A steady path, not an overnight story."
            description="Only verified company milestones are shown here."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {timeline.map((item, index) => (
              <div key={item.year} className="relative rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="inline-flex h-9 items-center rounded-full bg-brand-50 px-3 text-xs font-extrabold text-brand-700">
                  {item.year}
                </span>
                <h2 className="mt-3 text-sm font-bold text-ink">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                {index < timeline.length - 1 ? (
                  <span className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand-400 md:flex">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[#F7FAFD]">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Leadership"
              title="The people behind the company."
              description="Leadership names below are taken from the company's public website. Roles should be confirmed with management before publication."
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { name: "Sathish Kumar Durairaj", role: "Director" },
                { name: "Devi", role: "Managing Director" },
              ].map((person) => (
                <div key={person.name} className="rounded-2xl border border-line bg-white p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white">
                    {person.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <p className="mt-3 text-sm font-bold text-ink">{person.name}</p>
                  <p className="text-xs text-ink-muted">{person.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-ink">Visit or contact</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{fullAddress}</p>
            <p className="mt-1 text-xs text-ink-muted">{site.address.landmark}</p>
            <div className="mt-4 space-y-2">
              {site.phones.slice(0, 3).map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="flex items-center justify-between rounded-xl bg-[#F9FBFD] px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand-50"
                >
                  <span>{phone.display}</span>
                  <span className="text-[11px] font-normal text-ink-muted">{phone.label}</span>
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <Button href={googleMapsUrl} variant="secondary" size="md" className="w-full">
                Get directions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="primary" size="md" className="w-full">
                Contact the team
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 pt-2">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-brand-600 to-[#0A304F] px-6 py-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                See the product range for yourself.
              </h2>
              <p className="mt-1 text-sm text-white/75">
                Browse the catalogue or start a conversation with the team.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button href="/products" variant="accent" size="md">
                Explore products
              </Button>
              <Button href="/contact" variant="outline-white" size="md">
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
