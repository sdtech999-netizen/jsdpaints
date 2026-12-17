import type { Metadata } from "next";

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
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
  title: "About Us – JSD Paints & Jaskan SD Technologies",
  description:
    "Learn about JSD Paints, the decorative paint brand of Jaskan SD Technologies India Pvt Ltd – a Chennai company established in 2013 and incorporated in 2020, serving customers with paints, industrial products and business support.",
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
    color: "#0E5A96",
  },
  {
    icon: BadgeCheck,
    title: "Product focus",
    text: "A readable catalogue organised by surface and job, with economy and premium options clearly separated.",
    color: "#2E8B8B",
  },
  {
    icon: Handshake,
    title: "Practical support",
    text: "Enquiry routes for customers, painters, dealers, distributors and own-brand entrepreneurs.",
    color: "#E2725B",
  },
  {
    icon: Users,
    title: "Customer-first",
    text: "The first step is always a conversation about the requirement, not an instant sale.",
    color: "#7B4E8C",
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
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
            <div className="reveal-ed max-w-3xl">
              <span className="ed-eyebrow ed-eyebrow--coral text-coral">About JSD Paints</span>
              <h1 className="ed-title mt-5 text-ink">
                A Chennai paint brand with an{" "}
                <span className="text-cobalt">industrial backbone.</span>
              </h1>
              <p className="ed-lead mt-5 max-w-2xl">
                JSD Paints is the decorative paint brand of Jaskan SD Technologies
                India Pvt Ltd. We combine a customer-facing paint range with the
                company&apos;s established experience in industrial products,
                supply and technical support.
              </p>
              <div className="ed-hero__chips mt-6">
                <span className="ed-hero__chip">
                  <MapPin className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  Vyasarpadi, Chennai
                </span>
                <span className="ed-hero__chip">
                  <Palette className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  8 paint categories
                </span>
                <span className="ed-hero__chip">
                  <Factory className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  Own-brand routes
                </span>
              </div>
            </div>

            <div className="reveal-ed reveal-d1 relative mx-auto w-full max-w-[540px] pb-7 lg:max-w-none">
              <div className="relative aspect-[4/3.45] overflow-hidden rounded-[2rem] border border-ink/8 bg-cloud shadow-editorial">
                <SafeImage
                  src={siteImages.about.shop.src}
                  alt={siteImages.about.shop.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 44vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/45 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 right-4 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                  JSD Paints · Vyasarpadi
                </span>
              </div>
              <div className="absolute -bottom-1 left-4 aspect-[4/3] w-[38%] overflow-hidden rounded-[1.35rem] border-[5px] border-paper bg-white shadow-editorial sm:left-6">
                <SafeImage
                  src={siteImages.about.team.src}
                  alt={siteImages.about.team.alt}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <div className="absolute right-2 top-5 flex h-[5.4rem] w-[5.4rem] -rotate-3 flex-col items-center justify-center rounded-full border-[3px] border-navy bg-sun-400 text-center text-navy shadow-editorial sm:right-4">
                <span className="text-[8px] font-extrabold uppercase tracking-[0.14em]">Since</span>
                <strong className="font-display text-2xl font-extrabold leading-none">2013</strong>
                <span className="text-[7px] font-bold uppercase tracking-[0.12em]">Chennai</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="ed-stripe" aria-hidden="true" />

      <section className="ed-section-tight bg-white">
        <Container>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`reveal-ed rounded-2xl border border-ink/8 bg-paper p-5 ${index === 1 ? "reveal-d1" : index === 2 ? "reveal-d2" : index === 3 ? "reveal-d3" : ""}`}
              >
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-cobalt">{fact.label}</p>
                <p className="mt-2 break-words font-display text-[1.25rem] font-extrabold tracking-[-0.03em] text-ink">
                  {fact.value}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">{fact.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="ed-section overflow-hidden bg-paper">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="reveal-ed relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div className="relative aspect-[4/4.85] overflow-hidden rounded-[2rem] border border-ink/8 bg-cloud shadow-editorial">
              <SafeImage
                src={siteImages.about.team.src}
                alt={siteImages.about.team.alt}
                fill
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/35 via-transparent to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-5 -right-2 rounded-2xl border border-ink/8 bg-white p-4 shadow-editorial sm:-right-5">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-cobalt">Company origin</p>
              <p className="mt-0.5 font-display text-[1.9rem] font-extrabold leading-none tracking-[-0.04em] text-ink">2013</p>
              <p className="mt-1 text-[10px] text-ink-muted">Chennai, Tamil Nadu</p>
            </div>
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
              <Users className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
              JSD team &amp; production
            </div>
          </div>

          <div className="reveal-ed reveal-d1">
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  Built from an industrial business,{" "}
                  <span className="text-cobalt">focused on paint.</span>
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
                entrepreneurs – from a starter model to a paint manufacturing unit.
                The approach is deliberately transparent: headline figures are
                labelled, scope is confirmed in writing, and no profit or payback
                is guaranteed.
              </p>
            </div>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                "Decorative paints and primers",
                "Industrial inks and printers",
                "Dealer and distribution enquiries",
                "Own-brand business plans",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/products" variant="primary" size="md">
                Explore the product range
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="ed-section bg-cream">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title={
              <>
                Simple principles, <span className="text-cobalt">clearly stated.</span>
              </>
            }
            description="These are the standards we apply to the website and the way we present products and business plans."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="reveal-ed rounded-[1.5rem] border border-ink/8 bg-white p-6 shadow-soft">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${value.color}16`, color: value.color }}
                >
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">{value.title}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="ed-section bg-white">
        <Container>
          <SectionHeading
            eyebrow="Milestones"
            title={
              <>
                A steady path, not an <span className="text-cobalt">overnight story.</span>
              </>
            }
            description="Only verified company milestones are shown here."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`reveal-ed relative rounded-[1.5rem] border border-ink/8 p-6 ${index === 1 ? "reveal-d1 bg-navy text-white" : index === 2 ? "reveal-d2 bg-cream" : "bg-paper"}`}
              >
                <span
                  className={`inline-flex h-9 items-center rounded-full px-3.5 font-display text-xs font-extrabold ${index === 1 ? "bg-sun-400 text-navy" : "bg-cobalt text-white"}`}
                >
                  {item.year}
                </span>
                <h2 className={`mt-4 font-display text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] ${index === 1 ? "text-white" : "text-ink"}`}>
                  {item.title}
                </h2>
                <p className={`mt-2 text-[13px] leading-relaxed ${index === 1 ? "text-white/70" : "text-ink-soft"}`}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="ed-section bg-cream">
        <Container className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Leadership"
              title={
                <>
                  The people behind <span className="text-cobalt">the company.</span>
                </>
              }
              description="Leadership names below are taken from the company's public website. Roles should be confirmed with management before publication."
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                { name: "Sathish Kumar Durairaj", role: "Director", color: "#0E5A96" },
                { name: "Devi", role: "Managing Director", color: "#7B4E8C" },
              ].map((person) => (
                <div key={person.name} className="flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-5 shadow-soft">
                  <span
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold text-white"
                    style={{ backgroundColor: person.color }}
                  >
                    {person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-ink">{person.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ed-quote-panel relative overflow-hidden rounded-[1.75rem] p-6 shadow-editorial sm:p-8">
            <div aria-hidden="true" className="ed-ring -right-20 -top-20 h-64 w-64 text-white" />
            <div className="relative">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/80">Visit or contact</span>
              <h2 className="mt-3 font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-white">
                Talk to the team in Chennai.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{fullAddress}</p>
              <p className="mt-1 text-xs text-white/50">{site.address.landmark}</p>
              <div className="mt-5 space-y-2">
                {site.phones.slice(0, 3).map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/[0.13]"
                  >
                    <span>{phone.display}</span>
                    <span className="text-[10px] font-medium text-white/55">{phone.label}</span>
                  </a>
                ))}
              </div>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Button href={googleMapsUrl} variant="accent" size="md">
                  Get directions
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outline-white" size="md">
                  Contact the team
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-cobalt via-[#0c4f85] to-[#0b3b62] px-6 py-8 text-white shadow-editorial sm:px-9 sm:py-10">
            <div aria-hidden="true" className="ed-dab -right-14 -top-16 h-56 w-56 bg-sun-400/25 blur-2xl" />
            <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/70">See for yourself</span>
                <h2 className="mt-2 font-display text-[1.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[2.1rem]">
                  See the product range for yourself.
                </h2>
                <p className="mt-1.5 text-sm text-white/70">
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
          </div>
        </Container>
      </section>
    </>
  );
}
