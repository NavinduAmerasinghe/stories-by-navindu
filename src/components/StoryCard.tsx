import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Story } from "@/data/stories";
import { formatDate } from "@/lib/utils";

export function StoryCard({ story }: { story: Story }) {
  return (
    <Link
      href={`/stories/${story.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white/50 transition-all duration-500 hover:-translate-y-1 hover:border-amber/40 hover:shadow-2xl hover:shadow-amber/5 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-steel/40 dark:hover:shadow-steel/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={story.cover}
          alt={story.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-paper-50/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-900 backdrop-blur dark:bg-ink-950/80 dark:text-paper-50">
          {story.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-700/50 dark:text-paper-100/40">
          <time dateTime={story.date}>{formatDate(story.date)}</time>
          <span aria-hidden>·</span>
          <span>{story.readingTime}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-medium leading-snug text-ink-900 dark:text-paper-50">
          {story.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700/70 dark:text-paper-100/60">
          {story.excerpt}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-amber-deep dark:text-amber-soft">
          Read story
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
