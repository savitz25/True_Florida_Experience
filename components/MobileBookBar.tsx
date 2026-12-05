"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MobileBookBar() {
  const pathname = usePathname();
  if (pathname === "/book") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-forest/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Private land · Arcadia</p>
        <Link
          href="/book"
          className="rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-forest"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
