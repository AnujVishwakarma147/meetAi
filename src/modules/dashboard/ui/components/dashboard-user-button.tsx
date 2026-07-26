"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  CircleUserRound,
  HelpCircle,
  LogOut,
  Settings,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { GeneratedAvatar } from "@/components/generated-avatar";
import { authClient } from "@/lib/auth-client";

import {
  AccountPanelDialog,
  type AccountPanel,
} from "./account-panel-dialog";

interface DashboardUserButtonProps {
  userEmail: string;
  userImage?: string | null;
  userName: string;
  variant?: "profile" | "sign-out";
}

interface AccountAvatarProps {
  className: string;
  userImage?: string | null;
  userName: string;
}

const AccountAvatar = ({
  className,
  userImage,
  userName,
}: AccountAvatarProps) => {
  if (userImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        alt={userName}
        className={`${className} rounded-full object-cover`}
        src={userImage}
      />
    );
  }

  return (
    <GeneratedAvatar
      className={`${className} border-0 bg-teal-500 text-white ring-0`}
      seed={userName}
    />
  );
};

export const DashboardUserButton = ({
  userEmail,
  userImage,
  userName,
  variant = "profile",
}: DashboardUserButtonProps) => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<AccountPanel | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (containerRef.current && !containerRef.current.contains(target)) {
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
      document.removeEventListener("pointerdown", handlePointerDown);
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

  const openPanel = (panel: AccountPanel) => {
    setIsOpen(false);
    setActivePanel(panel);
  };

  const navigateFromPanel = (href: string) => {
    setActivePanel(null);
    router.push(href);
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

  const menuItemClass =
    "flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-[15px] font-medium text-white/90 transition hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none";

  return (
    <div className="relative" ref={containerRef}>
      {isOpen && (
        <div
          aria-label="Account menu"
          className="absolute inset-x-0 bottom-[calc(100%+10px)] z-50 w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#2f2f2f] p-2 text-white shadow-[0_24px_70px_rgba(0,0,0,.55)] ring-1 ring-black/20 animate-in fade-in-0 slide-in-from-bottom-2"
          id="dashboard-account-menu"
          role="menu"
        >
          <button
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/8 focus-visible:bg-white/8 focus-visible:outline-none"
            onClick={() => openPanel("profile")}
            role="menuitem"
            type="button"
          >
            <AccountAvatar
              className="size-9 shrink-0"
              userImage={userImage}
              userName={userName}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15px] font-semibold">
                {userName}
              </span>
              <span className="mt-0.5 block text-sm text-white/55">Free</span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-white/80" />
          </button>

          <div className="mx-3 my-2 h-px bg-white/15" />

          <div className="space-y-0.5">
            <button
              className={menuItemClass}
              onClick={openUpgrade}
              role="menuitem"
              type="button"
            >
              <Sparkles className="size-5" />
              Upgrade plan
            </button>
            <button
              className={menuItemClass}
              onClick={() => openPanel("personalization")}
              role="menuitem"
              type="button"
            >
              <SlidersHorizontal className="size-5" />
              Personalization
            </button>
            <button
              className={menuItemClass}
              onClick={() => openPanel("profile")}
              role="menuitem"
              type="button"
            >
              <CircleUserRound className="size-5" />
              Profile
            </button>
            <button
              className={menuItemClass}
              onClick={() => openPanel("settings")}
              role="menuitem"
              type="button"
            >
              <Settings className="size-5" />
              Settings
            </button>
          </div>

          <div className="mx-3 my-2 h-px bg-white/15" />

          <button
            className={menuItemClass}
            onClick={() => openPanel("help")}
            role="menuitem"
            type="button"
          >
            <HelpCircle className="size-5" />
            <span className="flex-1">Help</span>
            <ChevronRight className="size-5 text-white/80" />
          </button>
          <button
            className={`${menuItemClass} hover:bg-red-500/15 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-60`}
            disabled={isSigningOut}
            onClick={onSignOut}
            role="menuitem"
            type="button"
          >
            <LogOut
              className={`size-5 ${isSigningOut ? "animate-pulse" : ""}`}
            />
            {isSigningOut ? "Signing out..." : "Log out"}
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/30 p-2 shadow-lg">
        <button
          aria-controls="dashboard-account-menu"
          aria-expanded={isOpen}
          aria-haspopup="menu"
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl p-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          <AccountAvatar
            className="size-9 shrink-0"
            userImage={userImage}
            userName={userName}
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-white">
              {userName}
            </span>
            <span className="mt-0.5 block text-xs text-white/55">Free</span>
          </span>
        </button>

        <button
          className="h-10 shrink-0 cursor-pointer rounded-full border border-white/15 bg-white/8 px-4 text-sm font-semibold text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          onClick={openUpgrade}
          type="button"
        >
          Upgrade
        </button>
      </div>

      <AccountPanelDialog
        onNavigate={navigateFromPanel}
        onOpenChange={(open) => {
          if (!open) {
            setActivePanel(null);
          }
        }}
        onPanelChange={setActivePanel}
        open={activePanel !== null}
        panel={activePanel}
        userEmail={userEmail}
        userImage={userImage}
        userName={userName}
      />
    </div>
  );
};
