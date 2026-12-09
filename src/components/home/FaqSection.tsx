import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeFaqs } from "@/data/faqs";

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
    <section className="section bg-white">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title={
              <>
                Answers before you <span className="text-brand-600">ask.</span>
              </>
            }
            description="Straight answers about pricing, warranty, product information and business plans. For anything else, call or send an enquiry."
          />
        </div>
        <FaqAccordion items={homeFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }))} />
        <JsonLd data={schema} />
      </Container>
    </section>
  );
}
