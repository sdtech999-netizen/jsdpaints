import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, FileText, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "User Data Deletion", href: "/data-deletion" },
];

export function LegalShell({
  eyebrow,
  title,
  description,
  updated,
  currentPath,
  children,
}: {
  eyebrow: string;
  title: string;
  description: ReactNode;
  updated: string;
  currentPath: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <div aria-hidden="true" className="ed-dab -right-16 top-10 h-64 w-64 bg-sun-400/20 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: title }]} />
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl">
              <span className="ed-eyebrow ed-eyebrow--coral text-coral">{eyebrow}</span>
              <h1 className="ed-title mt-5 text-ink">{title}</h1>
              <p className="ed-lead mt-4 max-w-2xl">{description}</p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3.5 py-2 text-[11px] font-bold text-ink-soft">
                <ShieldCheck className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                Last updated: {updated}
              </p>
            </div>
            <div className="hidden justify-self-end rounded-[1.5rem] border border-ink/8 bg-white p-5 shadow-soft lg:block">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cobalt">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Legal &amp; privacy
              </div>
              <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-ink-soft">
                Clear information about how JSD Paints handles personal data, website use and customer
                requests.
              </p>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12">
          <div className="ed-panel min-w-0">{children}</div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="ed-quote-panel relative overflow-hidden rounded-[1.5rem] p-5 shadow-editorial sm:p-6">
              <div aria-hidden="true" className="ed-ring -right-16 -top-16 h-48 w-48 text-white" />
              <div className="relative">
                <span className="ed-eyebrow ed-eyebrow--light text-[9px] text-white/75">
                  Questions about this page?
                </span>
                <h2 className="mt-2 font-display text-[1.3rem] font-extrabold tracking-[-0.03em] text-white">
                  Talk to the team.
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-white/72">
                  Contact JSD Paints for privacy requests, order help or clarifications about our terms.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button href="/contact" variant="accent" size="md" className="w-full">
                    Contact us
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <a
                    href={`https://wa.me/${site.whatsapp.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn ed-btn--outline-white ed-btn--md w-full"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="ed-panel !p-5">
              <span className="ed-eyebrow text-[9px] text-cobalt">Legal pages</span>
              <ul className="mt-4 space-y-2.5">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={currentPath === item.href ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between gap-2 text-[13px] font-bold transition-colors hover:text-cobalt",
                        currentPath === item.href ? "text-cobalt" : "text-ink",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-ink/8 pt-4">
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-ink-soft hover:text-cobalt"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {site.phones[0].display}
                </a>
                <p className="mt-1 pl-5 text-[11px] text-ink-muted">{site.phones[0].label}</p>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
