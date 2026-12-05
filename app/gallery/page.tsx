import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of the slough, prairie, airboat, swamp buggy, and camp in Arcadia, Florida.",
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">The ground</p>
      <h1 className="mt-2 font-display text-5xl text-bone">Gallery</h1>
      <p className="mt-4 max-w-2xl leading-7 text-moss">
        Slough, prairie, boat, buggy, and camp. The country the lodge sits in.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {gallery.map((shot) => (
          <figure key={shot.src} className="overflow-hidden rounded-sm border border-gold/20 bg-forest-card">
            <div className="relative aspect-[3/2]">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </div>
            <figcaption className="px-4 py-3 text-sm text-gold">{shot.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Link
        href="/book"
        className="mt-10 inline-block rounded-sm bg-gold px-6 py-3 font-semibold text-forest hover:bg-gold-bright"
      >
        Book Now
      </Link>
    </section>
  );
}
