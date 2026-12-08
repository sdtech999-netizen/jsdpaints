import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Palette,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";


const swatches = ["#1673B9", "#F6B943", "#7FA98E", "#E2725B", "#7B4E8C"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cloud via-[#F8FBFD] to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-sun-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-[380px] w-[380px] rounded-full bg-brand-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dot-grid opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent_74%)]"
      />

      <Container className="relative grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700 shadow-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sun-400" aria-hidden="true" />
            JSD Paints &amp; Technologies · Chennai
          </span>

          <h1 className="mt-5 font-display text-[2.45rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-[3.1rem] lg:text-[3.35rem] xl:text-[3.65rem]">
            <span className="text-brand-600">Colour</span> Your World.
            <br />
            Build Your <span className="paint-underline">Future.</span>
          </h1>

          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
            Discover quality paint solutions and business opportunities with JSD
            Paints. Explore economy and premium decorative ranges, supported by
            a team that understands both colour and commerce.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/products" size="lg" variant="primary">
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/business-opportunities" size="lg" variant="secondary">
              Explore Business Opportunities
            </Button>
          </div>

          <ul className="mt-8 grid gap-2.5 text-sm font-medium text-ink-soft sm:grid-cols-3">
            {[
              "5-year company warranty*",
              "Economy & premium ranges",
              "Own-brand opportunities",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-ink-muted">
            *As stated on the current JSD price list. Confirm product-wise
            coverage with the team.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border border-white/80 bg-white shadow-card sm:aspect-[5/5] lg:aspect-[4/4.6]">
            <SafeImage
              src={siteImages.hero.src}
              alt={siteImages.hero.alt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 46vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-sun-500" aria-hidden="true" />
              Interior inspiration
            </span>

            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div className="flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-2 backdrop-blur">
                {swatches.map((color) => (
                  <span
                    key={color}
                    className="h-4 w-4 rounded-full ring-1 ring-white/80"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 text-[10px] font-bold uppercase tracking-wider text-ink-soft">
                  Colour range
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/products/premium-royal-matte-finish"
            className="absolute -bottom-6 left-2 flex w-[220px] items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-card transition-transform duration-300 hover:-translate-y-1 sm:left-4 sm:w-[248px]"
          >
            <div className="relative h-[76px] w-[58px] shrink-0 overflow-hidden rounded-xl bg-mist">
              <SafeImage
                src={siteImages.products.royalMatte.src}
                alt={siteImages.products.royalMatte.alt}
                fill
                sizes="60px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-600">
                Premium interiors
              </p>
              <p className="mt-0.5 text-sm font-bold leading-tight text-ink">
                Royal Maxima
              </p>
              <p className="mt-0.5 text-[11px] text-ink-muted">
                Matte &amp; glossy finishes
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700">
                View range
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <div className="absolute -right-2 top-6 hidden flex-col items-center rounded-2xl border border-sun-200 bg-white px-3.5 py-3 text-center shadow-soft sm:-right-4 sm:flex">
            <ShieldCheck className="h-6 w-6 text-brand-600" aria-hidden="true" />
            <p className="mt-1 font-display text-lg font-extrabold leading-none text-ink">
              5 yr
            </p>
            <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-ink-muted">
              warranty*
            </p>
          </div>

          <div className="absolute -left-3 top-24 hidden items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2.5 shadow-soft sm:flex">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Palette className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold leading-none text-ink">8</p>
              <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-ink-muted">
                product categories
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
