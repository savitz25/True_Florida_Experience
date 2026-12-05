"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery, galleryGroups } from "@/lib/content";

export function GalleryGrid() {
  const [group, setGroup] = useState<(typeof galleryGroups)[number]>("All");
  const shots = group === "All" ? gallery : gallery.filter((shot) => shot.group === group);

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery places">
        {galleryGroups.map((item) => {
          const selected = item === group;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setGroup(item)}
              className={
                selected
                  ? "rounded-sm bg-gold px-4 py-2 text-sm font-semibold text-forest"
                  : "rounded-sm border border-gold/40 px-4 py-2 text-sm text-bone hover:border-gold"
              }
            >
              {item}
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {shots.map((shot) => (
          <figure
            key={shot.src}
            className="overflow-hidden rounded-sm border border-gold/20 bg-forest-card"
          >
            <div className="relative aspect-[3/2]">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 50vw, 100vw"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-3 px-4 py-3">
              <span className="text-sm text-gold">{shot.caption}</span>
              <span className="text-xs uppercase tracking-[0.18em] text-moss">{shot.place}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
