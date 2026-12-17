import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { site, fullAddress } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How JSD Paints (Jaskan SD Technologies India Pvt Ltd) collects, uses and protects enquiry details, and how cookies and tracking are controlled.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <div aria-hidden="true" className="ed-dab -right-16 top-10 h-64 w-64 bg-sun-400/20 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Privacy notice" }]} />
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl">
              <span className="ed-eyebrow ed-eyebrow--coral text-coral">Privacy &amp; trust</span>
              <h1 className="ed-title mt-5 text-ink">Privacy notice</h1>
              <p className="ed-lead mt-4 max-w-2xl">
                This notice explains what happens to the details you send us, and how cookies and tracking are handled
                on this website.
              </p>
            </div>
            <div className="hidden justify-self-end rounded-[1.5rem] border border-ink/8 bg-white p-5 shadow-soft lg:block">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cobalt">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Your details, explained
              </div>
              <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-ink-soft">
                We collect only what an enquiry needs and use it to respond to you. Analytics and advertising run only with your consent.
              </p>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container className="grid gap-8 lg:grid-cols-[1fr_290px] lg:gap-12">
          <div className="ed-panel max-w-3xl">
            <div className="mb-8 flex items-start gap-3 rounded-2xl border border-sun-300/60 bg-sun-50 p-4 text-xs leading-relaxed text-[#7a4d0d]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>
                <strong className="font-bold">Draft for review.</strong> Items in square brackets must be
                completed by the company, and this notice should be reviewed by its legal adviser before it is
                relied upon.
              </p>
            </div>

            <div className="prose-editorial">
              <h2>1. Who we are</h2>
              <p>
                This website is operated by {site.legalName}, which trades as JSD Paints. Registered address:{" "}
                {fullAddress}. GST: {site.gst}. CIN: {site.cin}.
              </p>

              <h2>2. Enquiry details we collect</h2>
              <p>When you send an enquiry through this website, we collect only what the form asks for:</p>
              <ul>
                <li>Name, mobile number and city (required), and email address (optional).</li>
                <li>The product, business plan, dealer details or subject you select, and any message you write.</li>
                <li>Your consent choice and the time it was given.</li>
                <li>
                  Campaign information from the link you used to reach us (such as UTM source, medium and campaign),
                  the first page you landed on and the referring website.
                </li>
              </ul>
              <p>
                For security we store a salted, shortened fingerprint of your network address instead of the address
                itself. It is used only to limit abuse.
              </p>

              <h2>3. How we use your details</h2>
              <p>
                We use your details to respond to the enquiry you sent, to prepare a quotation or product information you
                asked for, and to keep a record of the enquiry. We do not use enquiry details for unrelated marketing.
              </p>

              <h2>4. Cookies, analytics and advertising</h2>
              <p>
                When you first visit, we ask you to choose between &ldquo;Accept all&rdquo; and &ldquo;Essential
                only&rdquo;. Your choice is stored in your browser.
              </p>
              <ul>
                <li>
                  <strong>Essential:</strong> the choice itself, and session data that keeps campaign information for
                  your visit. These work without consent and are not used for advertising.
                </li>
                <li>
                  <strong>Analytics (only with consent):</strong> Google Tag Manager and Google Analytics 4, used to
                  understand which pages are visited.
                </li>
                <li>
                  <strong>Advertising (only with consent):</strong> Meta Pixel and Google Ads conversion measurement,
                  used to measure campaigns. [Company to confirm which tags are active.]
                </li>
              </ul>
              <p>
                You can change your choice at any time by clearing this site&rsquo;s data in your browser, after which
                the notice will appear again.
              </p>

              <h2>5. Who we share details with</h2>
              <p>
                Enquiry details are processed by the service providers that run this website and store enquiries
                [company to name hosting, CRM or webhook providers]. Analytics and advertising providers receive
                information only where you have accepted those categories. We do not sell personal information.
              </p>

              <h2>6. How long we keep enquiries</h2>
              <p>[Company to confirm the retention period, for example: enquiries are kept for [X] months after the last contact.]</p>

              <h2>7. Security</h2>
              <p>
                The website uses HTTPS. Enquiry submissions are checked on the server, limited in frequency, and protected
                against duplicates and automated spam. The staff area is password-protected and not indexed by search
                engines.
              </p>

              <h2>8. Your rights</h2>
              <p>
                You may ask us to show, correct or delete the enquiry details we hold about you, or to stop contacting
                you about an enquiry. Contact us by phone or WhatsApp at {site.whatsapp.display}{" "}
                or by email at [company email address to be added].
              </p>

              <h2>9. Changes to this notice</h2>
              <p>We will update this notice when our forms or tracking change. The date of the latest update is shown below.</p>
              <p className="text-xs text-ink-muted">Last updated: [date to be added on publication]</p>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="ed-quote-panel relative overflow-hidden rounded-[1.5rem] p-5 shadow-editorial sm:p-6">
              <div aria-hidden="true" className="ed-ring -right-16 -top-16 h-48 w-48 text-white" />
              <div className="relative">
                <span className="ed-eyebrow ed-eyebrow--light text-[9px] text-white/75">Privacy questions?</span>
                <h2 className="mt-2 font-display text-[1.3rem] font-extrabold tracking-[-0.03em] text-white">Talk to the team.</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-white/72">
                  Ask us how your enquiry details are used, stored or removed.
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
              <span className="ed-eyebrow text-[9px] text-cobalt">Explore JSD Paints</span>
              <ul className="mt-4 space-y-2.5">
                {[
                  { label: "Product catalogue", href: "/products" },
                  { label: "Business opportunities", href: "/business-opportunities" },
                  { label: "About the company", href: "/about" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex items-center justify-between gap-2 text-[13px] font-bold text-ink transition-colors hover:text-cobalt">
                      {item.label}
                      <ArrowRight className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <a href={`tel:${site.phones[0].tel}`} className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-ink-soft hover:text-cobalt">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {site.phones[0].display}
              </a>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
