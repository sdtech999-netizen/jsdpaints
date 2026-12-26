import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ChatAssistant } from "@/components/chatbot/ChatAssistant";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { site, fullAddress } from "@/data/site";
import { siteImages } from "@/data/siteImages";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}#organization`,
  name: site.legalName,
  alternateName: "JSD Paints & Technologies",
  url: site.url,
  description: site.description,
  image: `${site.url}${siteImages.og.src}`,
  logo: `${site.url}/icon.svg`,
  telephone: site.phones[0].display,
  contactPoint: site.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.display,
    contactType: phone.label,
    areaServed: "IN",
    availableLanguage: ["English", "Tamil"],
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pincode,
    addressCountry: "IN",
  },
  areaServed: "India",
  foundingDate: String(site.established),
  identifier: [
    { "@type": "PropertyValue", name: "GST", value: site.gst },
    { "@type": "PropertyValue", name: "CIN", value: site.cin },
  ],
  knowsAbout: [
    "Decorative paints",
    "Interior paints",
    "Exterior paints",
    "Primers",
    "Waterproofing",
    "Paint manufacturing",
  ],
  slogan: site.tagline,
  ...(site.social.length ? { sameAs: site.social.map((item) => item.href) } : {}),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}#website`,
  url: site.url,
  name: "JSD Paints",
  publisher: { "@id": `${site.url}#organization` },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pb-16 sm:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <noscript>
        <style>{`.reveal-ed{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <ScrollReveal />
      <Footer />
      <FloatingContact />
      <ChatAssistant />
      <MobileActionBar />
      <ConsentBanner />
      <AnalyticsProvider />
      <span className="sr-only">{fullAddress}</span>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
    </div>
  );
}
