import Link from "next/link";
import { ArrowRight, Home, Palette } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-gradient-to-b from-cloud to-white">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <Palette className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          This page has been painted over.
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          The page you are looking for may have moved. Head back to the homepage
          or browse the product catalogue.
        </p>
        <div className="mt-7 flex flex-col gap-2 sm:flex-row">
          <Button href="/" variant="primary" size="lg">
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Button>
          <Button href="/products" variant="secondary" size="lg">
            Browse products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-semibold text-brand-700">
          <Link href="/business-opportunities" className="hover:underline">
            Business opportunities
          </Link>
          <Link href="/gallery" className="hover:underline">
            Gallery
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
        </div>
      </Container>
    </section>
  );
}
