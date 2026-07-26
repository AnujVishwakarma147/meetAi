"use client";

import { useState } from "react";

import { useIsMobile } from "@/hooks/use-mobile";

import { DashboardNavbar } from "./dashboard-navbar";
import { DashboardSidebar } from "./dashboard-sidebar";

interface DashboardShellProps {
  children: React.ReactNode;
  userEmail: string;
  userImage?: string | null;
  userName: string;
}

export const DashboardShell = ({
  children,
  userEmail,
  userImage,
  userName,
}: DashboardShellProps) => {
  const isMobile = useIsMobile(1024);

  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] =
    useState(true);

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] =
    useState(false);

  const isSidebarOpen = isMobile
    ? isMobileSidebarOpen
    : isDesktopSidebarOpen;

  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileSidebarOpen((current) => !current);
      return;
    }

    setIsDesktopSidebarOpen((current) => !current);
  };

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[#f5f7f6] transition-colors dark:bg-[#090d0b]">
      {/* Background decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -right-48 -top-48 size-[32rem] rounded-full bg-emerald-200/25 blur-3xl dark:bg-emerald-500/5" />

        <div className="absolute -bottom-64 left-1/3 size-[36rem] rounded-full bg-cyan-100/30 blur-3xl dark:bg-cyan-500/5" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.018)_1px,transparent_1px)]" />
      </div>

      <DashboardSidebar
        isDesktopOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        isOpen={isSidebarOpen}
        onMobileOpenChange={setIsMobileSidebarOpen}
        userEmail={userEmail}
        userImage={userImage}
        userName={userName}
      />

      <div
        className={`
          relative min-h-dvh w-full max-w-full
          transition-[margin-left,width] duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          will-change-[margin-left,width]
          motion-reduce:transition-none
          ${
            isDesktopSidebarOpen
              ? "lg:ml-76 lg:w-[calc(100%-19rem)]"
              : "lg:ml-0 lg:w-full"
          }
        `}
      >
        <DashboardNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
        />

        <main
          className="relative min-h-[calc(100dvh-4rem)] lg:min-h-[calc(100dvh-5rem)]"
          id="dashboard-content"
        >
          {children}
        </main>
      </div>
    </div>
  );
};
