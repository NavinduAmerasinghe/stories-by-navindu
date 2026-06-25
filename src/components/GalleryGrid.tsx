"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { photos, photoCategories, type PhotoCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

type Filter = PhotoCategory | "All";

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();

  const filtered =
    filter === "All" ? photos : photos.filter((p) => p.category === filter);

  const filters: Filter[] = ["All", ...photoCategories];

  return (
    <div>
      {/* Filter pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-all",
              filter === f
                ? "border-transparent bg-journey-gradient font-medium text-ink-950"
                : "border-black/10 text-ink-700/70 hover:border-amber/40 hover:text-ink-900 dark:border-white/10 dark:text-paper-100/60 dark:hover:border-steel/40 dark:hover:text-paper-50"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Masonry via CSS columns */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((photo, i) => (
            <motion.figure
              key={photo.id}
              layout={!reduce}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative block break-inside-avoid overflow-hidden rounded-2xl border border-black/5 dark:border-white/5"
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                width={photo.ratio === "tall" ? 800 : photo.ratio === "wide" ? 1100 : 900}
                height={photo.ratio === "tall" ? 1100 : photo.ratio === "wide" ? 760 : 900}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-mono text-[10px] uppercase tracking-journal text-amber-soft">
                  {photo.location}
                </span>
                <p className="mt-1 font-display text-sm font-medium leading-snug text-paper-50">
                  {photo.title}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-paper-100/70">
                  {photo.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
