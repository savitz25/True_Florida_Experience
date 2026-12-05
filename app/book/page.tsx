import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Book Now",
  description: "Request a date for a hunt, tour, or campsite at True Florida Experience.",
};

type BookPageProps = {
  searchParams: Promise<{ experience?: string }> | { experience?: string };
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;
  const experience = typeof params.experience === "string" ? params.experience : "";

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Hold a date</p>
        <h1 className="mt-2 font-display text-5xl text-bone">Book Now</h1>
        <p className="mt-4 leading-7 text-moss">
          Choose the class or the ride. A request is not a confirmation. The
          lodge checks season, license, and water before a deposit.
        </p>
        <ul className="mt-8 space-y-3 text-sm text-bone/90">
          <li>Alligator classes run Gladiator at $700 through Apex at $12,500.</li>
          <li>Hogs from $325. Osceola turkey from $2,800.</li>
          <li>Airboat from $65. Swamp buggy from $55.</li>
          <li>Camp from $35 primitive or $55 improved.</li>
        </ul>
      </div>
      <InquiryForm intent="book" initialExperience={experience} />
    </section>
  );
}
