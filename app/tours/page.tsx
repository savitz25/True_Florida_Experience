import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { tourIncluded, tours } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tours",
  description:
    "Airboat eco-tours from $65 and swamp buggy rides from $55 on private sawgrass and prairie in Arcadia, DeSoto County.",
};

export default function ToursPage() {
  return (
    <>
      <PageHero
        eyebrow="Water and prairie"
        title="Tours, not a theme park."
        lede="Airboats from $65. Swamp buggies from $55. Combo days if you want both machines before dark."
        image="/images/airboat-sawgrass.jpg"
        alt="Airboat moving through sawgrass"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6">
        {tours.map((tour) => (
          <article
            id={tour.id === "buggy" ? "buggy" : tour.id}
            key={tour.id}
            className="scroll-mt-24 grid overflow-hidden rounded-sm border border-gold/20 bg-forest-card lg:grid-cols-2"
          >
            <div className="relative min-h-64">
              <Image
                src={tour.image ?? "/images/dawn-prairie.jpg"}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">
                {tour.detail}
              </p>
              <h2 className="mt-2 font-display text-4xl text-bone">{tour.name}</h2>
              <p className="mt-3 font-display text-4xl text-gold">{tour.priceLabel}</p>
              <p className="mt-4 leading-7 text-moss">{tour.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm text-bone/90">
                {(tourIncluded[tour.id] ?? []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href={`/book?experience=${tour.id}`}
                className="mt-6 inline-flex w-fit rounded-sm bg-gold px-5 py-3 font-semibold text-forest hover:bg-gold-bright"
              >
                Book Now
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
