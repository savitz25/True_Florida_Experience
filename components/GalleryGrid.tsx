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
            className="group overflow-hidden rounded-sm border border-gold/20 bg-forest-card"
          >
            <button
              type="button"
              className="block w-full text-left"
              onClick={(event) => {
                const dialog = event.currentTarget.parentElement?.querySelector("dialog");
                dialog?.showModal();
              }}
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
            </button>
            <figcaption className="flex items-baseline justify-between gap-3 px-4 py-3">
              <span className="text-sm text-gold">{shot.caption}</span>
              <span className="text-xs uppercase tracking-[0.18em] text-moss">{shot.place}</span>
            </figcaption>
            <dialog className="w-[min(100%,56rem)] border border-gold/40 bg-forest p-0 text-bone backdrop:bg-forest/80">
              <div className="relative aspect-[3/2]">
                <Image src={shot.src} alt={shot.alt} fill className="object-cover" sizes="90vw" />
              </div>
              <form method="dialog" className="flex items-center justify-between gap-4 px-4 py-3">
                <p className="text-sm text-gold">{shot.caption}</p>
                <button className="text-sm text-bone hover:text-gold" type="submit">
                  Close
                </button>
              </form>
            </dialog>
          </figure>
        ))}
      </div>
    </>
  );
}
