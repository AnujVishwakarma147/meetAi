"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Gem,
  Orbit,
  Video,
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
    href: "/",
    label: "Meetings",
    icon: Video,
  },
  {
    href: "/agents",
    label: "Agents",
    icon: Bot,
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

  const closeMobileSidebar = () => {
    onMobileOpenChange(false);
  };

  return (
    <>
      {isMobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-zinc-950/50 backdrop-blur-sm lg:hidden"
          onClick={closeMobileSidebar}
          type="button"
        />
      )}

      <aside
        aria-hidden={!isOpen}
        className={`
          fixed inset-y-0 left-0 z-40 flex w-72 transform-gpu
          flex-col border-r border-white/10 bg-[#063a2d]
          text-white shadow-[20px_0_60px_rgba(0,0,0,0.12)]
          transition-transform duration-300
          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
          ${
            isDesktopOpen
              ? "lg:translate-x-0"
              : "lg:-translate-x-full"
          }
        `}
        inert={!isOpen}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <Link
            className="flex items-center gap-3"
            href="/"
            onClick={closeMobileSidebar}
          >
            <span className="grid size-11 place-items-center rounded-2xl bg-emerald-400 text-emerald-950 shadow-md">
              <Orbit className="size-6" />
            </span>

            <span className="text-xl font-bold tracking-tight">
              Meet<span className="text-emerald-300">.AI</span>
            </span>
          </Link>

          <button
            aria-label="Close navigation"
            className="grid size-9 place-items-center rounded-xl text-white/60 transition hover:bg-white/10 hover:text-white lg:hidden"
            onClick={closeMobileSidebar}
            type="button"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col px-4 py-6">
          {/* Main navigation */}
          <nav
            aria-label="Main navigation"
            className="space-y-2"
          >
            {navigation.map(
              ({ href, label, icon: Icon }) => {
                const isActive =
                  href === "/"
                    ? pathname === href
                    : pathname.startsWith(href);

                return (
                  <Link
                    aria-current={
                      isActive ? "page" : undefined
                    }
                    className={`
                      flex h-12 items-center gap-3 rounded-xl px-3
                      text-sm font-semibold transition
                      ${
                        isActive
                          ? "bg-white text-emerald-950 shadow-sm"
                          : "text-emerald-50/65 hover:bg-white/10 hover:text-white"
                      }
                    `}
                    href={href}
                    key={href}
                    onClick={closeMobileSidebar}
                  >
                    <span
                      className={`
                        grid size-9 place-items-center rounded-xl
                        ${
                          isActive
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-white/8 text-emerald-200"
                        }
                      `}
                    >
                      <Icon className="size-4.5" />
                    </span>

                    {label}
                  </Link>
                );
              },
            )}
          </nav>

          <div className="my-5 h-px bg-white/10" />

          {/* Upgrade */}
          <Link
            className={`
              flex h-12 items-center gap-3 rounded-xl px-3
              text-sm font-semibold transition
              ${
                pathname.startsWith("/upgrade")
                  ? "bg-white text-emerald-950 shadow-sm"
                  : "text-emerald-50/65 hover:bg-white/10 hover:text-white"
              }
            `}
            href="/upgrade"
            onClick={closeMobileSidebar}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-amber-400 text-amber-950">
              <Gem className="size-4.5" />
            </span>

            <span className="flex-1">Upgrade</span>

            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
              Pro
            </span>
          </Link>

          {/* User */}
          <div className="mt-auto pt-6">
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