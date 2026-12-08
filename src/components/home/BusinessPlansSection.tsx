import { ArrowRight, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { PlanCard } from "@/components/business/PlanCard";
import { plans, planDisclaimer } from "@/data/plans";

export function BusinessPlansSection() {
  return (
    <section className="section bg-cloud" id="business-plans">
      <Container>
        <SectionHeading
          eyebrow="Business opportunities"
          title={
            <>
              Four ways to enter the paint business with{" "}
              <span className="text-brand-600">JSD.</span>
            </>
          }
          description="From a smaller starter model to a full manufacturing unit, each plan has a different scope. Compare the headline figures, then request a written quotation for the plan that fits."
          action={
            <Button href="/business-opportunities#disclaimer" variant="primary" size="md">
              Compare all plans
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <PlanCard key={plan.slug} plan={plan} />
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-sun-200 bg-white p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <p className="text-[11px] leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Investment note:</strong>{" "}
            The prices shown are the headline figures printed in the current JSD
            brochure and are indicative only. Some brochure totals differ from the
            headline figure. No profit, return on investment or payback period is
            guaranteed. Final scope and cost are confirmed only in a written
            quotation.{" "}
            <a
              href="/business-opportunities#disclaimer"
              className="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2"
            >
              Read the full note
            </a>
            .
          </p>
        </div>

        <p className="sr-only">{planDisclaimer}</p>
      </Container>
    </section>
  );
}
