"use client";

import Link from "next/link";
import { Bot, Sparkles, Star, Video, X } from "lucide-react";

import { DashboardUserButton } from "./dashboard-user-button";

interface DashboardSidebarProps {
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  userEmail: string;
  userImage?: string | null;
  userName: string;
}

const navigation = [
  { icon: Video, label: "Meetings", href: "/" },
  { icon: Bot, label: "Agents", href: "/agents" },
];

export const DashboardSidebar = ({
  isDesktopOpen,
  isMobileOpen,
  onMobileOpenChange,
  userEmail,
  userImage,
  userName,
}: DashboardSidebarProps) => {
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
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#06271f] px-5 py-6 text-white transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          isDesktopOpen ? "lg:translate-x-0" : "lg:-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link className="flex items-center gap-3" href="/">
            <span className="grid size-12 place-items-center rounded-2xl bg-emerald-400/15 ring-1 ring-emerald-300/20">
              <Sparkles className="size-6 text-emerald-300" />
            </span>
            <span>
              <span className="block text-2xl font-bold tracking-tight">Meet.AI</span>
              <span className="block text-xs text-emerald-100/45">Intelligent workspace</span>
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

        <div className="my-8 h-px bg-white/10" />

        <nav className="space-y-2" aria-label="Main navigation">
          {navigation.map(({ href, icon: Icon, label }, index) => (
            <Link
              className={`flex h-12 w-full items-center gap-4 rounded-xl px-4 text-sm font-semibold transition ${
                index === 0
                  ? "bg-emerald-400/15 text-emerald-200"
                  : "text-emerald-50/65 hover:bg-white/7 hover:text-white"
              }`}
              href={href}
              key={label}
              onClick={() => onMobileOpenChange(false)}
            >
              <Icon className="size-5" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="my-8 h-px bg-white/10" />

        <Link
          className="flex h-12 items-center gap-4 rounded-xl px-4 text-sm font-semibold text-emerald-50/65 transition hover:bg-white/7 hover:text-white"
          href="/upgrade"
          onClick={() => onMobileOpenChange(false)}
        >
          <Star className="size-5" />
          Upgrade
        </Link>

        <div className="mt-auto">
          <DashboardUserButton
            userEmail={userEmail}
            userImage={userImage}
            userName={userName}
          />
        </div>
      </aside>
    </>
  );
};
