import { cn } from "@/lib/utils";

/**
 * The site's signature structural element: a field-journal style label.
 * Uses real latitudes (6°N Sri Lanka -> 61°N Finland) so the "journey north"
 * theme is encoded in the navigation itself, not just decoration.
 */
export function JournalLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-journal text-amber-deep dark:text-amber-soft",
        className
      )}
    >
      <span className="h-px w-6 bg-journey-gradient" aria-hidden />
      {children}
    </span>
  );
}
