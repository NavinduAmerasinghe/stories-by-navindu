"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stories, storyCategories } from "@/data/stories";
import { StoryCard } from "./StoryCard";
import { cn } from "@/lib/utils";

type Filter = (typeof storyCategories)[number] | "All";

export function StoriesList() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...storyCategories];
  const filtered =
    filter === "All" ? stories : stories.filter((s) => s.category === filter);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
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

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((story, i) => (
            <motion.div
              key={story.slug}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <StoryCard story={story} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
