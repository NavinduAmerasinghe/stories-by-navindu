import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ViewAllLink } from "./ViewAllLink";
import { photos } from "@/data/gallery";

export function PhotographyHighlights() {
  const highlights = photos.slice(0, 5);

  return (
    <section className="border-y border-black/5 bg-journey-soft py-20 dark:border-white/5 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Through My Lens"
            title="Photography highlights"
            intro="Golden coastlines in the south, blue winter mornings in the north — and the everyday moments in between."
          />
          <Reveal delay={0.1}>
            <ViewAllLink href="/photography" label="Full gallery" />
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {highlights.map((photo, i) => (
            <Reveal
              key={photo.id}
              delay={i * 0.06}
              className={i === 0 ? "col-span-2 row-span-2" : ""}
            >
              <Link
                href="/photography"
                className={`group relative block overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 ${
                  i === 0 ? "aspect-square sm:aspect-auto sm:h-full" : "aspect-square"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <p className="absolute inset-x-3 bottom-3 font-display text-xs leading-snug text-paper-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:text-sm">
                  {photo.title}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
