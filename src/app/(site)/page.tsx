import type { Metadata } from "next";
import { getPublicSettings } from "@/lib/catalog/settings";
import { Hero } from "@/components/home/Hero";
import { JourneysSection } from "@/components/home/JourneysSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { RangeShowcase } from "@/components/home/RangeShowcase";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { ManufacturingSection } from "@/components/home/ManufacturingSection";
import { BusinessPlansSection } from "@/components/home/BusinessPlansSection";
import { ApplicationsGallery } from "@/components/home/ApplicationsGallery";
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
      <CategoryGrid />
      <FeaturedProducts />
      <RangeShowcase />
      <WelcomeSection />
      <ManufacturingSection />
      <BusinessPlansSection />
      <ApplicationsGallery />
      <FaqSection />
      <BlogPreview />
      <FinalCta />
    </>
  );
}
