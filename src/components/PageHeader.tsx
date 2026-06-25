import type { ReactNode } from "react";
import { Container } from "./Container";
import { JournalLabel } from "./JournalLabel";
import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-10 h-72 w-72 rounded-full bg-amber/15 blur-[100px] dark:bg-amber/10" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-steel/20 blur-[100px] dark:bg-steel/10" />
      </div>
      <Container className="relative pb-12">
        <Reveal>
          <JournalLabel>{eyebrow}</JournalLabel>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-ink-900 dark:text-paper-50 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700/80 dark:text-paper-100/70">
              {intro}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
