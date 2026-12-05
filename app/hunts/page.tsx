import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { gatorIncluded, gatorTiers, hogDetails, otherHunts, turkeyDetails } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hunts",
  description:
    "Private-land alligator hunts in Arcadia from Gladiator at $700 to Apex at $12,500, plus wild hog hunts and guided Osceola turkey in DeSoto County.",
};

export default function HuntsPage() {
  return (
    <>
      <PageHero
        eyebrow="The book"
        title="Hunts on private ground."
        lede="Alligator classes from 4 feet to 12-plus, then hogs and Osceola turkey. One party. One class. Dates confirmed before a deposit."
        image="/images/gator-bank.jpg"
        alt="Alligator in dark water beside cypress"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-4xl text-bone">Alligator</h2>
        <p className="mt-3 max-w-2xl leading-7 text-moss">
          Price is per hunter for one alligator in the booked class. A guide is
          included. Harvest support is part of the day when an alligator is taken.
          We do not promise a specific animal. Processing and taxidermy are separate.
        </p>
        <ul className="mt-6 grid gap-2 text-sm text-bone/90 sm:grid-cols-2">
          {gatorIncluded.map((item) => (
            <li key={item} className="border-t border-gold/20 pt-2">
              {item}
            </li>
          ))}
        </ul>
        <ol className="mt-8 grid gap-4">
          {gatorTiers.map((tier, index) => (
            <li
              key={tier.id}
              className={
                tier.id === "apex"
                  ? "grid gap-4 rounded-sm border border-gold bg-forest-card p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                  : "grid gap-4 rounded-sm border border-gold/20 bg-forest-card p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
              }
            >
              <p className="font-display text-3xl text-gold/80">0{index + 1}</p>
              <div>
                <h3 className="font-display text-3xl text-bone">
                  {tier.name}{" "}
                  <span className="text-gold">{tier.detail}</span>
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-moss">
                  {tier.summary}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <p className="font-display text-4xl text-gold">{tier.priceLabel}</p>
                <Link
                  href={`/book?experience=${tier.id}`}
                  className="rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-forest hover:bg-gold-bright"
                >
                  Book Now
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="hogs" className="scroll-mt-24 border-t border-gold/20 bg-forest-deep">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
          {otherHunts.map((hunt) => (
            <article
              key={hunt.id}
              id={hunt.id}
              className="scroll-mt-24 overflow-hidden rounded-sm border border-gold/20 bg-forest-card"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={hunt.image ?? "/images/dawn-prairie.jpg"}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">
                  {hunt.detail}
                </p>
                <h2 className="mt-2 font-display text-4xl text-bone">{hunt.name}</h2>
                <p className="mt-2 font-display text-3xl text-gold">{hunt.priceLabel}</p>
                <p className="mt-3 leading-7 text-moss">{hunt.summary}</p>
                <ul className="mt-4 grid gap-2 text-sm text-bone/90">
                  {(hunt.id === "osceola" ? turkeyDetails.included : hogDetails.included).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  href={`/book?experience=${hunt.id}`}
                  className="mt-6 inline-block rounded-sm bg-gold px-4 py-2 font-semibold text-forest hover:bg-gold-bright"
                >
                  Book Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        {[hogDetails, turkeyDetails].map((block) => (
          <article key={block.title}>
            <h2 className="font-display text-4xl text-bone">{block.title}</h2>
            <p className="mt-4 leading-7 text-moss">{block.lede}</p>
          </article>
        ))}
      </section>
    </>
  );
}
