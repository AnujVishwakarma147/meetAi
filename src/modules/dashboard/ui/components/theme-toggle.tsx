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
      className="group relative ml-auto grid size-10 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/5 text-zinc-300 shadow-sm transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-violet-300"
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Light mode" : "Dark mode"}
      type="button"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-violet-500/10 opacity-0 transition group-hover:opacity-100" />
      {isDark ? (
        <Sun className="relative size-5 text-amber-400" />
      ) : (
        <MoonStar className="relative size-5" />
      )}
    </button>
  );
};
