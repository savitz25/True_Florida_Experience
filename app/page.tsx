import Image from "next/image";
import Link from "next/link";
import { faqs, featured, lodgeNotes, processSteps, property, reasons } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src="/images/hero-slough.jpg"
          alt="Cypress slough and black water at first light"
          fill
          priority
          className="hero-drift object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-forest/25" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6">
          <p className="text-xs uppercase tracking-[0.32em] text-gold">
            Arcadia, Florida · Private land
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] text-bone sm:text-7xl">
            {property.line}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-bone/90">
            Alligator, hog, and Osceola turkey hunts, plus airboat and swamp
            buggy days, on our own ground at {property.street}, {property.city}.
            Prairie, slough, and hammock in {property.country}.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-bone/80">
            <li className="rounded-sm border border-gold/30 px-3 py-1">Private land</li>
            <li className="rounded-sm border border-gold/30 px-3 py-1">Small parties</li>
            <li className="rounded-sm border border-gold/30 px-3 py-1">Deposit holds the date</li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/book?experience=gladiator"
              className="rounded-sm bg-gold px-6 py-3 text-center font-semibold text-forest hover:bg-gold-bright"
            >
              Book a hunt
            </Link>
            <Link
              href="/tours"
              className="rounded-sm border border-gold px-6 py-3 text-center font-semibold text-gold hover:bg-gold/10"
            >
              See the water
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold">
              On the property
            </p>
            <h2 className="mt-2 font-display text-4xl text-bone sm:text-5xl">
              Three ways onto the land
            </h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group overflow-hidden rounded-sm border border-gold/20 bg-forest-card"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">
                  {item.kicker}
                </p>
                <h3 className="mt-2 font-display text-3xl text-bone">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-moss">{item.copy}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-gold/20 bg-forest-deep">
        <div className="mx-auto grid max-w-6xl gap-px bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Alligator", "From $700", "/hunts"],
            ["Hogs", "From $325", "/hunts#hogs"],
            ["Osceola", "From $2,800", "/hunts#osceola"],
            ["Camp", "From $35", "/camping"],
          ].map(([label, price, href]) => (
            <Link key={label} href={href} className="bg-forest-deep px-6 py-8 hover:bg-forest-mist">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">{label}</p>
              <p className="mt-2 font-display text-4xl text-bone">{price}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Why us</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl text-bone sm:text-5xl">
          A working piece of Florida, kept for small parties.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {reasons.map((reason) => (
            <article key={reason.title} className="border-t border-gold/30 pt-4">
              <h3 className="font-display text-2xl text-gold">{reason.title}</h3>
              <p className="mt-2 leading-7 text-moss">{reason.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/book"
            className="rounded-sm bg-gold px-6 py-3 text-center font-semibold text-forest hover:bg-gold-bright"
          >
            Book Now
          </Link>
          <Link
            href="/about"
            className="rounded-sm border border-gold/50 px-6 py-3 text-center text-bone hover:border-gold"
          >
            About the property
          </Link>
        </div>
      </section>

      <section className="border-t border-gold/20 bg-forest-deep">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">How a day gets booked</p>
          <h2 className="mt-2 font-display text-4xl text-bone sm:text-5xl">Four steps, then the land.</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t border-gold/30 pt-4">
                <p className="font-display text-3xl text-gold">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-bone">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-moss">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">From the lodge book</p>
        <h2 className="mt-2 max-w-2xl font-display text-4xl text-bone sm:text-5xl">
          What parties ask for.
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-moss">
          These are the lodge’s notes on the days people request. They are not
          guest reviews, and they are not a harvest promise.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {lodgeNotes.map((note) => (
            <blockquote key={note.title} className="rounded-sm border border-gold/20 bg-forest-card p-5">
              <p className="font-display text-2xl text-gold">{note.title}</p>
              <p className="mt-3 leading-7 text-bone/90">{note.copy}</p>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Before you drive</p>
              <h2 className="mt-2 font-display text-4xl text-bone">A few straight answers</h2>
            </div>
            <Link href="/faq" className="text-gold hover:text-gold-bright">
              All questions
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {faqs.slice(0, 3).map((item) => (
              <article key={item.question} className="border-t border-gold/30 pt-4">
                <h3 className="font-display text-2xl text-bone">{item.question}</h3>
                <p className="mt-2 text-sm leading-6 text-moss">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
