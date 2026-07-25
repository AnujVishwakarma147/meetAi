"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BrainCircuit,
  CalendarClock,
  Gem,
  Orbit,
  X,
} from "lucide-react";

import { DashboardUserButton } from "./dashboard-user-button";

interface DashboardSidebarProps {
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  isOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  userEmail: string;
  userImage?: string | null;
  userName: string;
}

const navigation = [
  {
    activeClass: "bg-amber-400/12 text-amber-200 ring-1 ring-amber-300/15",
    href: "/",
    icon: CalendarClock,
    iconClass: "bg-amber-400/15 text-amber-300",
    label: "Meetings",
  },
  {
    activeClass: "bg-violet-400/15 text-violet-200 ring-1 ring-violet-300/20",
    href: "/agents",
    icon: BrainCircuit,
    iconClass: "bg-violet-400/15 text-violet-300",
    label: "Agents",
  },
];

export const DashboardSidebar = ({
  isDesktopOpen,
  isMobileOpen,
  isOpen,
  onMobileOpenChange,
  userEmail,
  userImage,
  userName,
}: DashboardSidebarProps) => {
  const pathname = usePathname();

  return (
    <>
      {isMobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-sm lg:hidden"
          onClick={() => onMobileOpenChange(false)}
          type="button"
        />
      )}

      <aside
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 left-0 z-40 flex w-72 transform-gpu flex-col overflow-hidden border-r border-white/10 bg-[#17131f] text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none before:pointer-events-none before:absolute before:-left-20 before:-top-24 before:size-72 before:rounded-full before:bg-violet-700/15 before:blur-3xl ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isDesktopOpen ? "lg:translate-x-0" : "lg:-translate-x-full"
        }`}
        inert={!isOpen}
      >
        <div className="relative flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5 lg:h-18">
          <Link className="flex items-center gap-3" href="/">
            <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-950/30 ring-1 ring-white/20">
              <Orbit className="size-6 text-white" />
            </span>
            <span>
              <span className="block text-2xl font-bold tracking-tight">Meet.AI</span>
              <span className="block text-xs text-violet-100/45">Intelligent workspace</span>
            </span>
          </Link>
          <button
            aria-label="Close navigation"
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 text-white shadow-sm transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 lg:hidden"
            onClick={() => onMobileOpenChange(false)}
            type="button"
          >
            <X aria-hidden="true" className="size-5 stroke-[2.5]" />
            <span className="sr-only">Close sidebar</span>
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-8">
          <nav className="space-y-2" aria-label="Main navigation">
            {navigation.map(
              ({ activeClass, href, icon: Icon, iconClass, label }) => {
                const isActive =
                  href === "/" ? pathname === href : pathname.startsWith(href);

                return (
                  <Link
                    className={`flex h-13 w-full items-center gap-3 rounded-2xl px-3 text-sm font-semibold transition ${
                      isActive
                        ? activeClass
                        : "text-zinc-400 hover:bg-white/7 hover:text-white"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    href={href}
                    key={label}
                    onClick={() => onMobileOpenChange(false)}
                  >
                    <span
                      className={`grid size-9 place-items-center rounded-xl ${iconClass}`}
                    >
                      <Icon className="size-4.5" />
                    </span>
                    {label}
                  </Link>
                );
              },
            )}
          </nav>

          <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <Link
            className="flex h-13 items-center gap-3 rounded-2xl px-3 text-sm font-semibold text-zinc-400 transition hover:bg-white/7 hover:text-white"
            href="/upgrade"
            onClick={() => onMobileOpenChange(false)}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-rose-400/15 text-rose-300">
              <Gem className="size-4.5" />
            </span>
            Upgrade
          </Link>

          <div className="mt-auto pt-8">
            <DashboardUserButton
              userEmail={userEmail}
              userImage={userImage}
              userName={userName}
            />
          </div>
        </div>
      </aside>
    </>
  );
};
