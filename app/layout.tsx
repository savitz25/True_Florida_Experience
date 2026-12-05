import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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
  title: {
    default: "True Florida Experience | Arcadia",
    template: "%s | True Florida Experience",
  },
  description:
    "Private-land alligator hunts, airboat tours, swamp buggy rides, and camping at 1280 SE Kitchen Dr, Arcadia, Florida.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen bg-forest font-sans text-bone antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-3 focus:py-2 focus:text-forest"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="scroll-mt-24">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
