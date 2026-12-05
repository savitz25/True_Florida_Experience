import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  alt: string;
};

export function PageHero({ eyebrow, title, lede, image, alt }: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[52svh] overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/75 to-forest/30" />
      <div className="relative mx-auto flex min-h-[52svh] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">
          <span className="mr-3 inline-block h-px w-8 bg-gold align-middle" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-bone sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-bone/85 sm:text-lg">
          {lede}
        </p>
      </div>
    </section>
  );
}
