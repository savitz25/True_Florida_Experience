import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { PropertyMap } from "@/components/PropertyMap";
import { property } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact True Florida Experience at 1280 SE Kitchen Dr, Arcadia, Florida.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-gold">The lodge</p>
        <h1 className="mt-2 font-display text-5xl text-bone">Contact</h1>
        <p className="mt-4 max-w-md leading-7 text-moss">
          Leave a name and a way back. Tell us the hunt, the tour, or the camp
          you want. We answer from Arcadia.
        </p>
        <address className="mt-8 not-italic leading-8 text-bone">
          {property.name}
          <br />
          {property.street}
          <br />
          {property.city}
        </address>
        <a className="mt-4 inline-block text-gold hover:text-gold-bright" href={property.maps}>
          Open in maps
        </a>
        <div className="mt-8">
          <PropertyMap />
        </div>
      </div>
      <InquiryForm intent="contact" />
    </section>
  );
}
