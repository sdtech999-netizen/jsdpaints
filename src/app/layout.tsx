import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { site, fullAddress } from "@/data/site";
import { siteImages } from "@/data/siteImages";
import { JsonLd } from "@/components/ui/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "JSD Paints & Technologies | Colour Your World. Build Your Future.",
    template: "%s | JSD Paints",
  },
  description: site.description,
  keywords: [
    "JSD Paints",
    "Jaskan SD Technologies",
    "paint manufacturer Chennai",
    "interior paints",
    "exterior paints",
    "primers",
    "damp proof paint",
    "waterproofing",
    "ceiling paint",
    "paint franchise",
    "paint manufacturing unit",
    "own brand paint",
    "paint business opportunity",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Paint manufacturing and distribution",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: "JSD Paints",
    title: "JSD Paints & Technologies | Colour Your World. Build Your Future.",
    description: site.description,
    images: [
      {
        url: siteImages.og.src,
        width: 1800,
        height: 1014,
        alt: siteImages.og.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JSD Paints & Technologies",
    description: site.description,
    images: [siteImages.og.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1673B9",
  colorScheme: "light",
};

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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans pb-16 sm:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingContact />
        <MobileActionBar />
        <ConsentBanner />
        <AnalyticsProvider />
        <span className="sr-only">{fullAddress}</span>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </body>
    </html>
  );
}
