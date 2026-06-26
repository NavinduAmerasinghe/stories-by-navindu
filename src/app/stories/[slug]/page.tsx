import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { stories, getStory } from "@/data/stories";
import { Container } from "@/components/Container";
import { JournalLabel } from "@/components/JournalLabel";
import { StoryCard } from "@/components/StoryCard";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const story = getStory(params.slug);
  if (!story) return { title: "Story not found" };
  return {
    title: story.title,
    description: story.excerpt,
    openGraph: {
      title: story.title,
      description: story.excerpt,
      type: "article",
      publishedTime: story.date,
      images: [{ url: story.cover }],
    },
  };
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  const story = getStory(params.slug);
  if (!story) notFound();

  const related = stories
    .filter((s) => s.slug !== story.slug && s.category === story.category)
    .slice(0, 3);
  const fallback = stories.filter((s) => s.slug !== story.slug).slice(0, 3);
  const recommendations = related.length ? related : fallback;

  return (
    <article>
      {/* Cinematic cover */}
      <header className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <Image
          src={story.coverBg ?? story.cover}
          alt={story.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/20" />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="pb-10">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-journal text-paper-100/70 transition hover:text-amber-soft"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All stories
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-journal text-amber-soft">
              <span>{story.category}</span>
              <span className="text-paper-100/40">·</span>
              <span className="text-paper-100/60">{formatDate(story.date)}</span>
              <span className="text-paper-100/40">·</span>
              <span className="text-paper-100/60">{story.readingTime} read</span>
            </div>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-medium leading-[1.08] tracking-tight text-paper-50 sm:text-5xl">
              {story.title}
            </h1>
          </Container>
        </div>
      </header>

      <Container className="py-14">
        <div className="mx-auto max-w-prose">
          <p className="mb-8 border-l-2 border-amber pl-5 font-display text-xl italic leading-relaxed text-ink-700/80 dark:text-paper-100/70">
            {story.excerpt}
          </p>

          <div className="article-prose">
            {story.body.map((block, i) =>
              block.startsWith("## ") ? (
                <h2 key={i}>{block.replace("## ", "")}</h2>
              ) : (
                <p key={i}>{block}</p>
              )
            )}
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-black/5 pt-6 dark:border-white/5">
            <p className="font-mono text-[11px] uppercase tracking-journal text-ink-700/50 dark:text-paper-100/40">
              Written by Navindu Amerasinghe
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-sm font-medium text-amber-deep dark:text-amber-soft"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>

      {/* Related */}
      <section className="border-t border-black/5 bg-journey-soft py-16 dark:border-white/5">
        <Container>
          <JournalLabel>Keep reading</JournalLabel>
          <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink-900 dark:text-paper-50">
            More from the journal
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {recommendations.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        </Container>
      </section>
    </article>
  );
}
