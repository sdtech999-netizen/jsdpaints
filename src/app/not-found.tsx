import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

export default function NotFound() {
  return (
    <div className="pb-16 sm:pb-0">
      <Header />
      <main id="main-content">
        <NotFoundHero />
      </main>
      <Footer />
      <FloatingContact />
      <MobileActionBar />
    </div>
  );
}

function NotFoundHero() {
  return (
    <section className="ed-hero ed-hero--dark relative flex min-h-[72vh] items-center overflow-hidden">
      <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden="true" className="ed-ring -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 text-white" />
      <div aria-hidden="true" className="ed-dab -left-20 bottom-0 h-80 w-80 bg-ocean/35 blur-3xl" />
      <Container className="relative z-10 py-16 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="relative">
            <span
              aria-hidden="true"
              className="block select-none text-center font-display text-[10rem] font-extrabold leading-[0.78] tracking-[-0.1em] text-transparent sm:text-[13rem] lg:text-[15rem]"
              style={{ WebkitTextStroke: "2px rgba(255,255,255,0.28)" }}
            >
              4<span className="text-sun-400" style={{ WebkitTextStroke: "0" }}>0</span>4
            </span>
          </div>
          <div>
            <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/80">Error 404</span>
            <h1 className="ed-title mt-4 text-white">
              This page has been{" "}
              <span className="text-sun-400">painted over.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/72 sm:text-[0.98rem]">
              The page you are looking for may have moved. Head back to the homepage
              or browse the product catalogue.
            </p>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <Button href="/" variant="accent" size="lg">
                <Home className="h-4 w-4" aria-hidden="true" />
                Back to home
              </Button>
              <Button href="/products" variant="outline-white" size="lg">
                Browse products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-white/75">
              <Link href="/business-opportunities" className="hover:text-white hover:underline">Business opportunities</Link>
              <Link href="/gallery" className="hover:text-white hover:underline">Gallery</Link>
              <Link href="/blog" className="hover:text-white hover:underline">Blog</Link>
              <Link href="/contact" className="hover:text-white hover:underline">Contact</Link>
            </div>
          </div>
        </div>
      </Container>
      <div className="ed-color-bar absolute inset-x-0 bottom-0 h-1.5 rounded-none" aria-hidden="true">
        <span style={{ backgroundColor: "#0E5A96" }} />
        <span style={{ backgroundColor: "#2E8B8B" }} />
        <span style={{ backgroundColor: "#F6B943" }} />
        <span style={{ backgroundColor: "#E2725B" }} />
        <span style={{ backgroundColor: "#7B4E8C" }} />
      </div>
    </section>
  );
}
