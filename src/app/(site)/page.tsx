import type { Metadata } from "next";
import { getPublicSettings } from "@/lib/catalog/settings";
import { Hero } from "@/components/home/Hero";
import { JourneysSection } from "@/components/home/JourneysSection";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { RangeShowcase } from "@/components/home/RangeShowcase";
import { WhyChoose } from "@/components/home/WhyChoose";
import { BusinessPlansSection } from "@/components/home/BusinessPlansSection";
import { ManufacturingSection } from "@/components/home/ManufacturingSection";
import { ApplicationsGallery } from "@/components/home/ApplicationsGallery";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { FinalCta } from "@/components/home/FinalCta";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSettings();
  return {
    title: settings.seo.title,
    description: settings.seo.description,
    alternates: { canonical: "/" },
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <JourneysSection />
      <WelcomeSection />
      <CategoryGrid />
      <FeaturedProducts />
      <RangeShowcase />
      <WhyChoose />
      <BusinessPlansSection />
      <ManufacturingSection />
      <ApplicationsGallery />
      <TestimonialsSection />
      <FaqSection />
      <BlogPreview />
      <FinalCta />
    </>
  );
}
