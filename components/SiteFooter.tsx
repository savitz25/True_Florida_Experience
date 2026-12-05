import Link from "next/link";
import { property } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/20 bg-forest-deep">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-bone">True Florida</p>
          <p className="mt-2 text-sm uppercase tracking-[0.22em] text-gold">
            Private land. Arcadia.
          </p>
        </div>
        <address className="not-italic text-sm leading-7 text-moss">
          {property.street}
          <br />
          {property.city}
          <br />
          <a className="text-gold hover:text-gold-bright" href={property.maps}>
            Open the map
          </a>
        </address>
        <div className="flex flex-col items-start gap-3 text-sm">
          <Link className="text-bone hover:text-gold" href="/hunts">
            Hunts
          </Link>
          <Link className="text-bone hover:text-gold" href="/tours">
            Tours
          </Link>
          <Link className="text-bone hover:text-gold" href="/camping">
            Camping
          </Link>
          <Link className="text-bone hover:text-gold" href="/faq">
            FAQ
          </Link>
          <Link className="text-bone hover:text-gold" href="/about">
            The Property
          </Link>
          <Link
            href="/book"
            className="mt-2 rounded-sm bg-gold px-4 py-2 font-semibold text-forest hover:bg-gold-bright"
          >
            Book Now
          </Link>
        </div>
      </div>
      <p className="border-t border-white/5 px-4 py-4 text-center text-xs text-moss">
        Hunts run in season on private land. A Florida hunting license and any
        required permits or tags stay with the guest.
      </p>
    </footer>
  );
}
