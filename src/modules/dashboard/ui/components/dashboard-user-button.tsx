"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  CreditCard,
  Gem,
  LogOut,
  UserRound,
} from "lucide-react";

import { GeneratedAvatar } from "@/components/generated-avatar";
import { authClient } from "@/lib/auth-client";

interface DashboardUserButtonProps {
  userEmail: string;
  userImage?: string | null;
  userName: string;
  variant?: "profile" | "sign-out";
}

export const DashboardUserButton = ({
  userEmail,
  userImage,
  userName,
  variant = "profile",
}: DashboardUserButtonProps) => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      );

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const onSignOut = async () => {
    setIsSigningOut(true);

    try {
      const result = await authClient.signOut();

      if (result.error) {
        setIsSigningOut(false);
        return;
      }

      router.replace("/sign-in");
      router.refresh();
    } catch {
      setIsSigningOut(false);
    }
  };

  const openUpgrade = () => {
    setIsOpen(false);
    router.push("/upgrade");
  };

  if (variant === "sign-out") {
    return (
      <button
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSigningOut}
        onClick={onSignOut}
        type="button"
      >
        <LogOut aria-hidden="true" className="size-4" />
        {isSigningOut ? "Signing out..." : "Sign out"}
      </button>
    );
  }

  return (
    <div className="relative" ref={containerRef}>
      {/* Dropdown */}
      {isOpen && (
        <div
          aria-label="Account menu"
          className="absolute inset-x-0 bottom-[calc(100%+12px)] z-50 overflow-hidden rounded-3xl border border-emerald-200/15 bg-[#0a3b2f]/98 text-white shadow-[0_28px_80px_-18px_rgba(0,0,0,0.65)] ring-1 ring-black/10 backdrop-blur-xl animate-in fade-in-0 slide-in-from-bottom-2"
          id="dashboard-account-menu"
          role="menu"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-14 size-36 rounded-full bg-emerald-300/10 blur-3xl"
          />

          <div className="relative border-b border-white/10 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-300/10">
                <UserRound aria-hidden="true" className="size-4.5" />
              </span>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold">
                  {userName}
                </p>

                <p className="mt-0.5 truncate text-xs text-emerald-100/50">
                  {userEmail}
                </p>
              </div>
            </div>
          </div>

          <div className="relative space-y-1.5 p-2.5">
            <button
              className="group/action flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 text-sm font-medium text-emerald-50/70 transition-all hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:text-white focus-visible:outline-none"
              onClick={openUpgrade}
              role="menuitem"
              type="button"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/10 transition-transform group-hover/action:scale-105">
                <CreditCard aria-hidden="true" className="size-4" />
              </span>

              <span className="flex-1 text-left">Billing and plans</span>

              <Gem
                aria-hidden="true"
                className="size-3.5 text-amber-300/80 transition-transform group-hover/action:-translate-y-0.5 group-hover/action:scale-110"
              />
            </button>

            <button
              className="group/action flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 text-sm font-medium text-emerald-50/70 transition-all hover:bg-red-400/10 hover:text-red-200 focus-visible:bg-red-400/10 focus-visible:text-red-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSigningOut}
              onClick={onSignOut}
              role="menuitem"
              type="button"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-red-400/10 text-red-300 ring-1 ring-red-300/10 transition-transform group-hover/action:scale-105">
                <LogOut
                  aria-hidden="true"
                  className={`size-4 ${isSigningOut ? "animate-pulse" : ""}`}
                />
              </span>

              <span className="flex-1 text-left">
                {isSigningOut ? "Signing out..." : "Sign out"}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Profile trigger */}
      <button
        aria-controls="dashboard-account-menu"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="group relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border border-emerald-200/15 bg-linear-to-r from-white/9 to-emerald-300/5 p-2.5 text-left shadow-[0_12px_35px_-18px_rgba(0,0,0,0.7)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200/25 hover:from-white/12 hover:to-emerald-300/8 hover:shadow-[0_18px_45px_-20px_rgba(0,0,0,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-10 size-24 rounded-full bg-emerald-300/8 blur-2xl"
        />

        <span className="relative shrink-0">
          {userImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={userName}
              className="size-12 rounded-2xl object-cover ring-2 ring-white/15"
              src={userImage}
            />
          ) : (
            <GeneratedAvatar
              className="size-12 rounded-2xl border-0 ring-2 ring-white/15"
              seed={userName}
            />
          )}

          <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-[3px] border-[#0a3b2f] bg-emerald-400 shadow-sm" />
        </span>

        <span className="relative min-w-0 flex-1">
          <span className="block truncate text-sm font-bold text-white">
            {userName}
          </span>

          <span className="mt-0.5 block truncate text-[11px] text-emerald-100/45">
            {userEmail}
          </span>
        </span>

        <span
          className={`relative grid size-9 shrink-0 place-items-center rounded-xl text-emerald-100/55 ring-1 ring-white/5 transition-all ${
            isOpen
              ? "bg-emerald-300/15 text-emerald-200"
              : "bg-white/5 group-hover:bg-white/10 group-hover:text-white"
          }`}
        >
          <ChevronDown
            aria-hidden="true"
            className={`
              size-4 transition-transform duration-300
              ${isOpen ? "rotate-180" : ""}
            `}
          />
        </span>
      </button>
    </div>
  );
};
