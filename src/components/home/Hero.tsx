import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";

const tickerItems = [
  "Interior paints",
  "Exterior paints",
  "Primers",
  "Damp proof & waterproofing",
  "Ceiling paints",
  "Glossy & matte finishes",
  "Base paints",
  "Speciality coatings",
];

const trust = [
  "5-year company warranty*",
  "Economy & premium ranges",
  "Own-brand opportunities",
];

const swatches = ["#7FA98E", "#F6B943", "#E2725B", "#1673B9"];

function TickerGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {tickerItems.map((item, index) => (
        <span key={item} className="flex items-center">
          <span className="px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-navy sm:px-8 sm:text-xs">
            {item}
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: ["#0E5A96", "#E2725B", "#2E8B8B", "#7B4E8C"][index % 4] }}
            aria-hidden="true"
          />
        </span>
      ))}
      <span className="px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-navy sm:px-8 sm:text-xs">
        Make room for colour.
      </span>
      <span className="mr-5 h-2 w-2 rounded-full bg-cobalt sm:mr-8" aria-hidden="true" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="ed-hero ed-hero--cobalt overflow-hidden">
      <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="ed-dab -left-24 top-24 h-80 w-80 bg-sun-400/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="ed-ring -bottom-32 right-24 h-[430px] w-[430px] text-white"
      />

      <Container className="relative z-10 grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-20 lg:pt-20">
        <div className="max-w-[640px]">
          <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/85 sm:text-[11px]">
            JSD Paints &amp; Technologies · Chennai · Est. 2013
          </span>

          <h1 className="ed-hero-title mt-6 text-white">
            <span className="block">Colour your</span>
            <span className="block text-sun-400">world.</span>
            <span className="mt-5 block font-display text-[clamp(1.45rem,3vw,2.35rem)] font-extrabold uppercase leading-none tracking-[-0.02em] text-white">
              Build your{" "}
              <span className="inline-block -rotate-1 rounded-md bg-sun-400 px-2.5 pb-1 pt-0.5 text-navy">
                future.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-white/80 sm:text-[1.05rem]">
            Beautiful interiors, weather-ready exteriors and a business built on
            colour. Discover the JSD range across economy and premium finishes —
            made for Indian homes, and for the next chapter you want to paint.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/products" variant="accent" size="lg">
              Find your colour
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/business-opportunities" variant="outline-white" size="lg">
              Business opportunities
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5 text-[12px] font-semibold text-white/80">
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[10px] leading-relaxed text-white/45">
            *As stated on the current JSD price list. Confirm product-wise coverage with the team.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div className="ed-hero__collage">
            <span className="ed-hero__stamp" aria-hidden="true">
              <span className="text-[8px] font-extrabold uppercase tracking-[0.14em]">Est.</span>
              <strong className="font-display text-[1.15rem] font-extrabold leading-none">2013</strong>
              <span className="text-[7px] font-bold uppercase tracking-[0.1em]">Chennai</span>
            </span>

            <div className="ed-hero__shot ed-hero__shot--main ed-parallax" data-parallax="0.045">
              <SafeImage
                src={siteImages.hero.src}
                alt={siteImages.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/55 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-sun-500" aria-hidden="true" />
                Sage calm · living room
              </span>
              <div className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-full bg-white/92 px-3 py-2 backdrop-blur sm:flex">
                {swatches.map((color) => (
                  <span
                    key={color}
                    className="h-3.5 w-3.5 rounded-full ring-1 ring-white"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 text-[8px] font-extrabold uppercase tracking-[0.1em] text-ink/70">
                  Colour edit
                </span>
              </div>
            </div>

            <Link
              href="/products?category=interior-paints"
              aria-label="Explore interior paint colours"
              className="ed-hero__shot ed-hero__shot--small"
            >
              <SafeImage
                src={siteImages.applications.livingOrange.src}
                alt={siteImages.applications.livingOrange.alt}
                fill
                sizes="(max-width: 1024px) 34vw, 16vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/45 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/92 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                Terracotta warmth
              </span>
            </Link>

            <Link
              href="/products/premium-royal-matte-finish"
              className="ed-hero__note group flex items-center gap-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="relative h-[68px] w-[52px] shrink-0 overflow-hidden rounded-xl bg-cream">
                <SafeImage
                  src={siteImages.products.royalMatte.src}
                  alt={siteImages.products.royalMatte.alt}
                  fill
                  sizes="60px"
                  className="object-contain p-1"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-cobalt">
                  Premium interiors
                </span>
                <span className="mt-0.5 block font-display text-[15px] font-extrabold leading-tight text-ink">
                  Royal Maxima
                </span>
                <span className="mt-0.5 block text-[10px] text-ink-muted">
                  Matte &amp; glossy finishes
                </span>
              </span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun-400 text-navy transition-transform duration-300 group-hover:rotate-6">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </Container>

      <div className="relative z-10 border-y-2 border-navy/10 bg-sun-400" aria-hidden="true">
        <div className="ed-marquee">
          <div className="ed-marquee__track">
            <TickerGroup />
            <TickerGroup />
          </div>
        </div>
      </div>
    </section>
  );
}
