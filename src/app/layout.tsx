import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { siteImages } from "@/data/siteImages";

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
    images: [{ url: siteImages.og.src, width: 1800, height: 1014, alt: siteImages.og.alt }],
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
