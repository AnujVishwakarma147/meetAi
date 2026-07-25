"use client";

import { useEffect, useState } from "react";
import { PanelLeftClose, PanelLeftOpen, Search } from "lucide-react";

import { DashboardCommand } from "./dashboard-command";
import { ThemeToggle } from "./theme-toggle";

interface DashboardNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const DashboardNavbar = ({
  isSidebarOpen,
  onToggleSidebar,
}: DashboardNavbarProps) => {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setCommandOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <nav
        aria-label="Dashboard toolbar"
        className={`sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/10 bg-[#17131f] px-4 text-white transition-[padding-left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-6 lg:h-18 lg:pr-8 ${
          isSidebarOpen ? "lg:pl-8" : "lg:pl-20"
        }`}
      >
        <button
          aria-expanded={isSidebarOpen}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 shadow-sm transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-violet-300 lg:hidden"
          onClick={onToggleSidebar}
          type="button"
        >
          {isSidebarOpen ? (
            <PanelLeftClose aria-hidden="true" className="size-5" />
          ) : (
            <PanelLeftOpen aria-hidden="true" className="size-5" />
          )}
        </button>

        <button
          aria-label="Search dashboard"
          className="flex h-10 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 text-left text-sm text-zinc-400 shadow-sm transition hover:border-violet-400/50 hover:bg-white/8 hover:text-zinc-300 sm:max-w-md sm:px-4"
          onClick={() => setCommandOpen(true)}
          type="button"
        >
          <Search className="size-4 shrink-0" />
          <span className="truncate">Search meetings and agents</span>
          <kbd className="ml-auto hidden shrink-0 rounded-md border border-white/10 bg-white/8 px-2 py-0.5 text-[11px] font-medium text-zinc-400 shadow-sm sm:inline-flex">
            ⌘ K
          </kbd>
        </button>
        <ThemeToggle />
      </nav>

      <DashboardCommand open={commandOpen} setOpen={setCommandOpen} />
    </>
  );
};
