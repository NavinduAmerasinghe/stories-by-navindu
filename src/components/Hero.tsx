"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Images, User } from "lucide-react";
import { site } from "@/data/site";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      {/* Ambient gradient field */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-[36rem] w-[36rem] rounded-full bg-amber/20 blur-[120px] dark:bg-amber/10" />
        <div className="absolute -right-32 bottom-0 h-[34rem] w-[34rem] rounded-full bg-steel/25 blur-[120px] dark:bg-steel/15" />
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-aurora/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-journal text-ink-700/70 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-paper-100/60">
              <span className="h-1.5 w-1.5 rounded-full bg-journey-gradient" />
              {site.journey.from.lat} {site.journey.from.place} → {site.journey.to.lat} {site.journey.to.place}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.6rem] font-medium leading-[1.04] tracking-tight text-ink-900 dark:text-paper-50 sm:text-6xl lg:text-7xl"
          >
            Stories through{" "}
            <span className="bg-journey-gradient bg-[length:200%_auto] bg-clip-text text-transparent">
              Technology, Travel
            </span>{" "}
            &amp; Creativity
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700/80 dark:text-paper-100/70"
          >
            A personal journal of student life, research, travel, photography,
            writing, and creative storytelling from Sri Lanka to Finland.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/stories"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-ink-800 dark:bg-paper-50 dark:text-ink-950 dark:hover:bg-paper-100"
            >
              Explore Stories
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/photography"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-medium text-ink-900 transition hover:border-amber/50 hover:bg-white/40 dark:border-white/15 dark:text-paper-50 dark:hover:border-steel/50 dark:hover:bg-white/5"
            >
              <Images className="h-4 w-4" />
              View Gallery
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink-700/80 transition hover:text-amber-deep dark:text-paper-100/70 dark:hover:text-amber-soft"
            >
              <User className="h-4 w-4" />
              About Me
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-journal text-ink-700/50 dark:text-paper-100/40"
          >
            <span>Software Engineer</span>
            <span>Research Assistant</span>
            <span>Writer</span>
            <span>Photographer</span>
            <span>Visual Storyteller</span>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      {!reduce && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-ink-700/30 p-1.5 dark:border-paper-100/30">
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-journey-gradient"
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}
