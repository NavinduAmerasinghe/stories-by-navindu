import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-16">
      <Container className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-journal text-amber-deep dark:text-amber-soft">
          Off the map · Error 404
        </p>
        <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ink-900 dark:text-paper-50 sm:text-7xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-ink-700/70 dark:text-paper-100/60">
          Somewhere between 6°N and 61°N, this one got lost. Let's get you back to a
          place with a view.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-ink-800 dark:bg-paper-50 dark:text-ink-950 dark:hover:bg-paper-100"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back home
        </Link>
      </Container>
    </section>
  );
}
