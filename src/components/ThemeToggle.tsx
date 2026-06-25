"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/40 backdrop-blur transition hover:border-amber/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-steel/50"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-[18px] w-[18px] text-amber-soft transition group-hover:rotate-45" />
        ) : (
          <Moon className="h-[18px] w-[18px] text-steel-deep transition group-hover:-rotate-12" />
        )
      ) : (
        <span className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
