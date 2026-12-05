import type { Metadata } from "next";
import Link from "next/link";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Slough, sawgrass, prairie, swamp buggy, and oak-hammock camp on private land in Arcadia, Florida.",
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">The ground</p>
      <h1 className="mt-2 font-display text-5xl text-bone">Gallery</h1>
      <p className="mt-4 max-w-2xl leading-7 text-moss">
        Slough, prairie, boat, buggy, and camp. The country the lodge sits in.
      </p>
      <GalleryGrid />
      <Link
        href="/book"
        className="mt-10 inline-block rounded-sm bg-gold px-6 py-3 font-semibold text-forest hover:bg-gold-bright"
      >
        Book Now
      </Link>
    </section>
  );
}
