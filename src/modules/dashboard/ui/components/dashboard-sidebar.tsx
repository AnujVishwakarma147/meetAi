"use client";

import { useState } from "react";
import Link from "next/link";
import { Bot, Menu, Sparkles, Star, Video, X } from "lucide-react";

import { DashboardUserButton } from "./dashboard-user-button";

interface DashboardSidebarProps {
  userEmail: string;
  userImage?: string | null;
  userName: string;
}

const navigation = [
  { icon: Video, label: "Meetings", href: "/" },
  { icon: Bot, label: "Agents", href: "/agents" },
];

export const DashboardSidebar = ({
  userEmail,
  userImage,
  userName,
}: DashboardSidebarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <button
        aria-label="Open navigation"
        className="fixed left-4 top-4 z-30 grid size-11 place-items-center rounded-xl bg-[#06271f] text-white shadow-lg lg:hidden"
        onClick={() => setIsMenuOpen(true)}
        type="button"
      >
        <Menu className="size-5" />
      </button>

      {isMenuOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
          type="button"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#06271f] px-5 py-6 text-white transition-transform duration-300 lg:translate-x-0 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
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
            className="grid size-9 place-items-center rounded-lg text-emerald-50/70 hover:bg-white/10 lg:hidden"
            onClick={() => setIsMenuOpen(false)}
            type="button"
          >
            <X className="size-5" />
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
              onClick={() => setIsMenuOpen(false)}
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
          onClick={() => setIsMenuOpen(false)}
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
