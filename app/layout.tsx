import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { MobileBookBar } from "@/components/MobileBookBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { property, siteUrl } from "@/lib/content";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "True Florida Experience | Arcadia Gator Hunts and Airboat Tours",
    template: "%s | True Florida Experience",
  },
  description:
    "Private-land alligator, hog, and Osceola turkey hunts, airboat eco-tours, swamp buggy rides, and camping at 1280 SE Kitchen Dr, Arcadia, Florida, in Peace River country.",
  keywords: [
    "Arcadia Florida alligator hunt",
    "private land gator hunt",
    "Peace River country",
    "DeSoto County hunting",
    "Arcadia airboat tour",
    "swamp buggy ride",
    "Osceola turkey hunt",
    "hog hunt Arcadia",
    "camping Arcadia Florida",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: property.name,
    title: "True Florida Experience | Private land in Arcadia",
    description:
      "Alligator hunts, airboat tours, swamp buggy rides, and camping on private ground at 1280 SE Kitchen Dr, Arcadia.",
    images: [{ url: "/images/hero-slough.jpg", width: 1200, height: 800, alt: "Cypress slough at first light" }],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen bg-forest pb-20 font-sans text-bone antialiased lg:pb-0">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-3 focus:py-2 focus:text-forest"
        >
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: property.name,
            description:
              "Private-land alligator, hog, and Osceola turkey hunts, airboat eco-tours, swamp buggy rides, and camping in Arcadia, Florida.",
            url: siteUrl,
            image: `${siteUrl}/images/hero-slough.jpg`,
            address: {
              "@type": "PostalAddress",
              streetAddress: property.street,
              addressLocality: "Arcadia",
              addressRegion: "FL",
              addressCountry: "US",
            },
            areaServed: "Arcadia, DeSoto County, Florida",
          }}
        />
        <SiteHeader />
        <main id="content" className="scroll-mt-24">
          {children}
        </main>
        <SiteFooter />
        <MobileBookBar />
      </body>
    </html>
  );
}
