"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut } from "lucide-react";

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
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function onSignOut() {
    setIsSigningOut(true);

    try {
      const result = await authClient.signOut();

      if (result.error) {
        setIsSigningOut(false);
        return;
      }

      router.replace("/sign-in");
    } catch {
      setIsSigningOut(false);
    }
  }

  if (variant === "sign-out") {
    return (
      <button
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
        disabled={isSigningOut}
        onClick={onSignOut}
        type="button"
      >
        <LogOut className="size-4" />
        {isSigningOut ? "Signing out..." : "Sign out"}
      </button>
    );
  }

  return (
    <div className="relative">
      {isOpen && (
        <div className="absolute inset-x-0 bottom-[calc(100%+10px)] rounded-xl border border-white/10 bg-[#10372e] p-2 shadow-2xl">
          <button
            className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-emerald-50/80 hover:bg-white/10"
            disabled={isSigningOut}
            onClick={onSignOut}
            type="button"
          >
            <LogOut className="size-4" />
            {isSigningOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      )}

      <button
        aria-expanded={isOpen}
        className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 text-left transition hover:bg-white/15"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        {userImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={userName}
            className="size-12 shrink-0 rounded-full object-cover"
            src={userImage}
          />
        ) : (
          <GeneratedAvatar
            className="size-12 shrink-0 border-0"
            seed={userName}
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{userName}</span>
          <span className="mt-0.5 block truncate text-xs text-emerald-50/50">
            {userEmail}
          </span>
        </span>
        <ChevronDown
          className={`size-4 text-emerald-50/60 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
};
