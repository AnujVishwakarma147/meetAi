"use client";

import { useEffect, useState } from "react";
import { PanelLeftClose, PanelLeftOpen, Search } from "lucide-react";

import { DashboardCommand } from "./dashboard-command";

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
        className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-zinc-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:h-18 lg:px-8"
      >
        <button
          aria-expanded={isSidebarOpen}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="grid size-10 shrink-0 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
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
          className="flex h-10 min-w-0 flex-1 items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 text-left text-sm text-zinc-500 shadow-sm transition hover:border-emerald-200 hover:bg-white sm:max-w-md sm:px-4"
          onClick={() => setCommandOpen(true)}
          type="button"
        >
          <Search className="size-4 shrink-0" />
          <span className="truncate">Search meetings and agents</span>
          <kbd className="ml-auto hidden shrink-0 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-500 shadow-sm sm:inline-flex">
            ⌘ K
          </kbd>
        </button>
      </nav>

      <DashboardCommand open={commandOpen} setOpen={setCommandOpen} />
    </>
  );
};
