import type { ReactNode } from "react";
import { JournalLabel } from "./JournalLabel";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <JournalLabel>{eyebrow}</JournalLabel>
      <h2 className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink-900 dark:text-paper-50 sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base leading-relaxed text-ink-700/80 dark:text-paper-100/70">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
