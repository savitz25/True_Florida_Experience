import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PropertyMap } from "@/components/PropertyMap";
import { property } from "@/lib/content";

export const metadata: Metadata = {
  title: "About the Property",
  description:
    "Private prairie, slough, and oak hammock at 1280 SE Kitchen Dr, Arcadia, Florida, in DeSoto County and Peace River country.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate min-h-[60svh] overflow-hidden">
        <Image
          src="/images/dawn-prairie.jpg"
          alt="Florida prairie meeting a wetland at dawn"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-forest/20" />
        <div className="relative mx-auto flex min-h-[60svh] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">DeSoto County</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl text-bone sm:text-6xl">
            About the property
          </h1>
        </div>
      </section>
      <article className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-lg leading-8 text-bone/90">
          <p>
            True Florida Experience is based at {property.street}, {property.city},
            in {property.region}. Arcadia is {property.country}. The land we book
            is private: dry prairie, wet slough, and oak hammock on the same piece
            of ground, not a public ramp on the river.
          </p>
          <p>
            Alligator hunts stay on water we control. Airboats run the sawgrass.
            The swamp buggy takes the high trail when the prairie is the better
            seat. Camp is under the oaks, a short ride from the boats.
          </p>
          <p>
            Parties stay small. A hunt books one class, not a promise of a
            named animal. Tours are eco runs, not a show with a script. If the
            weather turns the water, we move the day or we move the date.
          </p>
          <p>
            Florida hunting licenses, alligator permits, and turkey tags belong
            to the guest. We confirm the legal season before a deposit is due.
          </p>
        </div>
        <aside className="h-fit rounded-sm border border-gold/30 bg-forest-card p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Find the lodge</p>
          <p className="mt-3 font-display text-3xl text-bone">{property.street}</p>
          <p className="text-moss">{property.city}</p>
          <a className="mt-4 inline-block text-gold hover:text-gold-bright" href={property.maps}>
            Directions
          </a>
          <Link
            href="/book"
            className="mt-6 block rounded-sm bg-gold px-4 py-3 text-center font-semibold text-forest hover:bg-gold-bright"
          >
            Book Now
          </Link>
        </aside>
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl text-bone">Find the gate</h2>
          <p className="mt-3 max-w-2xl leading-7 text-moss">
            Hunts, tours, and camp check in at the same address. Use the pin,
            then tell the lodge what time you expect to roll in.
          </p>
          <div className="mt-6">
            <PropertyMap />
          </div>
        </div>
      </article>
    </>
  );
}
