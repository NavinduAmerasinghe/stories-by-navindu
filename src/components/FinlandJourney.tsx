import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { JournalLabel } from "./JournalLabel";
import { Reveal } from "./Reveal";

const stats = [
  { value: "9,000 km", label: "From home to here" },
  { value: "06° → 61°", label: "Latitude travelled north" },
  { value: "2 lakes", label: "And rapids through the city" },
  { value: "∞ light", label: "Summer nights that never end" },
];

export function FinlandJourney() {
  return (
    <section className="border-y border-black/5 bg-ink-900 py-20 text-paper-50 dark:border-white/5 dark:bg-ink-950 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <JournalLabel>61°N · Tampere, Finland</JournalLabel>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl">
              My Tampere University &amp;{" "}
              <span className="bg-journey-gradient bg-clip-text text-transparent">
                Finland journey
              </span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-paper-100/70">
              Studying for a master's degree at Tampere University meant trading
              tropical afternoons for a city of red-brick mills, two lakes, and the
              friendliest quiet I've ever known. It's where my engineering, research,
              and creative lives finally came together — and where this journal began.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              {stats.map((s) => (
                <div key={s.label} className="bg-ink-900/40 p-5 dark:bg-ink-950/40">
                  <p className="font-display text-2xl font-medium text-paper-50">
                    {s.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-journal text-paper-100/50">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/stories"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-amber-soft"
            >
              Read the Finland stories
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="https://picsum.photos/seed/tampere-journey/900/1120"
                alt="Tampere, Finland — a winter city of brick and lakes"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-mono text-[11px] uppercase tracking-journal text-amber-soft">
                  Field note
                </p>
                <p className="mt-1 font-display text-lg leading-snug text-paper-50">
                  "In June the sky is still glowing at 9pm. I'm learning to store the
                  light while I can."
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
