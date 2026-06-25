import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ViewAllLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 self-start rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium text-ink-900 transition hover:border-amber/50 hover:bg-white/40 dark:border-white/10 dark:text-paper-50 dark:hover:border-steel/50 dark:hover:bg-white/5"
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
