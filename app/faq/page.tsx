import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about private-land alligator, hog, and Osceola turkey hunts, airboat and swamp buggy tours, and camping in Arcadia, Florida.",
};

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Before you book</p>
      <h1 className="mt-2 font-display text-5xl text-bone">Questions from the lodge</h1>
      <p className="mt-4 leading-7 text-moss">
        Arcadia, DeSoto County, on private ground in Peace River country. Prices
        below are the posted book. A request still waits on season, license, and water.
      </p>
      <div className="mt-10 grid gap-4">
        {faqs.map((item) => (
          <article key={item.question} className="rounded-sm border border-gold/20 bg-forest-card p-5">
            <h2 className="font-display text-2xl text-bone">{item.question}</h2>
            <p className="mt-3 leading-7 text-moss">{item.answer}</p>
          </article>
        ))}
      </div>
      <Link
        href="/book"
        className="mt-10 inline-block rounded-sm bg-gold px-6 py-3 font-semibold text-forest hover:bg-gold-bright"
      >
        Request a date
      </Link>
    </section>
  );
}
