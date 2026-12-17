import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";

/** Homepage FAQ with FAQPage structured data. The markup matches the visible questions exactly. */
export function FaqSection() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="ed-section bg-cream">
      <Container className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title={
              <>
                Answers before you <span className="text-cobalt">ask.</span>
              </>
            }
            description="Straight answers about pricing, warranty, product information and business plans. For anything else, call or send an enquiry."
          />
          <div className="mt-7 rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-cobalt">
              Prefer a conversation?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              The JSD team can help match the product, pack size or plan to your project.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt hover:underline">
                Ask the team
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1f6969] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <FaqAccordion items={homeFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }))} />
        <JsonLd data={schema} />
      </Container>
    </section>
  );
}
