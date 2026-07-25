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
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative ml-auto grid size-10 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-600 shadow-sm transition hover:border-violet-300 hover:text-violet-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-violet-400/50 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Light mode" : "Dark mode"}
      type="button"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100 opacity-0 transition group-hover:opacity-100 dark:from-violet-500/10 dark:to-fuchsia-500/10" />
      {isDark ? (
        <Sun className="relative size-5 text-amber-400" />
      ) : (
        <MoonStar className="relative size-5" />
      )}
    </button>
  );
};
