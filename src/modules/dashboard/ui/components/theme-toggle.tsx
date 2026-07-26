"use client";

import { useSyncExternalStore } from "react";
import { MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export const ThemeToggle = () => {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const { resolvedTheme, setTheme } = useTheme();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      aria-label={
        isDark ? "Switch to light mode" : "Switch to dark mode"
      }
      className="group relative grid size-10 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-zinc-200/80 bg-white text-zinc-600 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Light mode" : "Dark mode"}
      type="button"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-amber-300/15 to-emerald-400/15 opacity-0 transition-opacity group-hover:opacity-100" />

      {isDark ? (
        <Sun
          aria-hidden="true"
          className="relative size-5 text-amber-400 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
        />
      ) : (
        <MoonStar
          aria-hidden="true"
          className="relative size-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
        />
      )}
    </button>
  );
};