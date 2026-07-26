"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Bot,
  CalendarDays,
  Command,
  Gem,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
} from "lucide-react";

import { DashboardCommand } from "./dashboard-command";
import { ThemeToggle } from "./theme-toggle";

interface DashboardNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const getPageDetails = (pathname: string) => {
  if (pathname.startsWith("/meetings/")) {
    return {
      title: "Meeting details",
      description: "Review the meeting, agent, and AI-generated insights",
      icon: CalendarDays,
    };
  }

  if (pathname.startsWith("/meetings")) {
    return {
      title: "Meetings",
      description: "Plan conversations and review meeting insights",
      icon: CalendarDays,
    };
  }

  if (pathname.startsWith("/agents/")) {
    return {
      title: "Agent details",
      description: "Configure and manage your AI agent",
      icon: Bot,
    };
  }

  if (pathname.startsWith("/agents")) {
    return {
      title: "AI Agents",
      description: "Build and manage your intelligent teammates",
      icon: Bot,
    };
  }

  if (pathname.startsWith("/upgrade")) {
    return {
      title: "Upgrade",
      description: "Unlock more power for your workspace",
      icon: Gem,
    };
  }

  return {
    title: "Dashboard",
    description: "Your Meet.AI workspace overview",
    icon: CalendarDays,
  };
};

export const DashboardNavbar = ({
  isSidebarOpen,
  onToggleSidebar,
}: DashboardNavbarProps) => {
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);

  const pageDetails = getPageDetails(pathname);
  const PageIcon = pageDetails.icon;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        setCommandOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#101512]/85">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:h-20 lg:px-7">
          {/* Sidebar toggle */}
          <button
            aria-expanded={isSidebarOpen}
            aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
            className="group grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-zinc-200/80 bg-white text-zinc-600 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-emerald-400/40 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-300"
            onClick={onToggleSidebar}
            type="button"
          >
            {isSidebarOpen ? (
              <PanelLeftClose
                aria-hidden="true"
                className="size-5 transition-transform group-hover:scale-110"
              />
            ) : (
              <PanelLeftOpen
                aria-hidden="true"
                className="size-5 transition-transform group-hover:scale-110"
              />
            )}
          </button>

          {/* Current page */}
          <div className="hidden min-w-0 items-center gap-3 border-l border-zinc-200 pl-4 md:flex dark:border-white/10">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-300/10">
              <PageIcon aria-hidden="true" className="size-4.5" />
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                {pageDetails.title}
              </p>

              <p className="mt-0.5 hidden truncate text-[11px] text-zinc-500 xl:block dark:text-zinc-400">
                {pageDetails.description}
              </p>
            </div>
          </div>

          {/* Search */}
          <button
            aria-label="Search meetings and agents"
            className="group mx-auto flex h-10 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3 text-left text-sm text-zinc-500 shadow-sm transition-all hover:border-emerald-300 hover:bg-white hover:shadow-md sm:max-w-md sm:px-4 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:border-emerald-400/40 dark:hover:bg-white/8 dark:hover:text-zinc-300"
            onClick={() => setCommandOpen(true)}
            type="button"
          >
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-300"
            />

            <span className="truncate">
              Search meetings and agents
            </span>

            <kbd className="ml-auto hidden shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[10px] font-semibold text-zinc-500 shadow-sm sm:inline-flex dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
              <Command aria-hidden="true" className="size-3" />
              Ctrl K
            </kbd>
          </button>

          {/* Workspace badge */}
          <div className="hidden h-10 items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 text-xs font-semibold text-emerald-700 xl:flex dark:border-emerald-300/10 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>

            AI workspace
          </div>

          <ThemeToggle />
        </div>

        {/* Premium gradient border */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
      </header>

      <DashboardCommand
        open={commandOpen}
        setOpen={setCommandOpen}
      />
    </>
  );
};
