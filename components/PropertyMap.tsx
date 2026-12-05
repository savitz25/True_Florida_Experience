import { property } from "@/lib/content";

export function PropertyMap() {
  return (
    <div className="overflow-hidden rounded-sm border border-gold/30 bg-forest-card">
      <iframe
        title="Map of 1280 SE Kitchen Dr, Arcadia, Florida"
        src={property.mapEmbed}
        className="h-72 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <p className="text-sm text-moss">
          {property.street}, {property.city}
        </p>
        <a className="text-sm text-gold hover:text-gold-bright" href={property.maps}>
          Open the map
        </a>
      </div>
    </div>
  );
}
