import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { RangeShowcase } from "@/components/home/RangeShowcase";
import { WhyChoose } from "@/components/home/WhyChoose";
import { BusinessPlansSection } from "@/components/home/BusinessPlansSection";
import { ManufacturingSection } from "@/components/home/ManufacturingSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WelcomeSection />
      <CategoryGrid />
      <RangeShowcase />
      <WhyChoose />
      <BusinessPlansSection />
      <ManufacturingSection />
      <TestimonialsSection />
      <BlogPreview />
      <FinalCta />
    </>
  );
}
