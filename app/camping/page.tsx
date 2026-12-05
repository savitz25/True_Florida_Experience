import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PropertyMap } from "@/components/PropertyMap";
import { campIncluded, camps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Camping",
  description:
    "Camp on the same private Arcadia property as the hunts. Primitive sites from $35 and improved sites from $55 a night.",
};

export default function CampingPage() {
  return (
    <>
      <PageHero
        eyebrow="Stay on the land"
        title="Camp where you hunt."
        lede="Primitive sites are $35 a night. Improved sites are $55. Quiet, shaded, and on the same property as the boats."
        image="/images/oak-camp.jpg"
        alt="Canvas tent under live oaks"
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
        {camps.map((camp) => (
          <article key={camp.id} className="overflow-hidden rounded-sm border border-gold/20 bg-forest-card">
            <div className="relative aspect-[3/2]">
              <Image
                src={camp.image ?? "/images/oak-camp.jpg"}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">{camp.detail}</p>
              <h2 className="mt-2 font-display text-4xl text-bone">{camp.name}</h2>
              <p className="mt-2 font-display text-4xl text-gold">{camp.priceLabel}</p>
              <p className="mt-3 leading-7 text-moss">{camp.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm text-bone/90">
                {(campIncluded[camp.id] ?? []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href={`/book?experience=${camp.id}`}
                className="mt-6 inline-block rounded-sm bg-gold px-4 py-2 font-semibold text-forest hover:bg-gold-bright"
              >
                Book a site
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="border-t border-gold/20">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-3xl text-bone">What to expect</h2>
          <ul className="mt-4 grid gap-3 text-moss sm:grid-cols-2">
            <li>Fires stay in the ring. Pack out what you packed in.</li>
            <li>Quiet hours after dark. The hunt starts early.</li>
            <li>Primitive means no hookups. Improved adds a pad, table, and electric.</li>
            <li>Check-in is at 1280 SE Kitchen Dr, Arcadia.</li>
          </ul>
          <div className="mt-8">
            <PropertyMap />
          </div>
        </div>
      </section>
    </>
  );
}
