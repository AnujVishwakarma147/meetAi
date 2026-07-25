"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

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
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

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
    <div className="min-h-dvh overflow-x-clip bg-[#f6f8f7] transition-colors dark:bg-[#0d0c12]">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-10 h-16 bg-[#17131f] lg:h-18"
      />
      <DashboardSidebar
        isDesktopOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        isOpen={isSidebarOpen}
        onMobileOpenChange={setIsMobileSidebarOpen}
        userEmail={userEmail}
        userImage={userImage}
        userName={userName}
      />
      <button
        aria-expanded={isDesktopSidebarOpen}
        aria-label={
          isDesktopSidebarOpen ? "Close sidebar" : "Open sidebar"
        }
        className={`fixed top-4 z-50 hidden size-10 cursor-pointer place-items-center rounded-xl border border-white/15 bg-[#2b2633] text-zinc-200 shadow-sm transition-[left,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-violet-300/40 hover:bg-[#342e3d] hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 motion-reduce:transition-none lg:grid ${
          isDesktopSidebarOpen ? "left-[14.25rem]" : "left-8"
        }`}
        onClick={toggleSidebar}
        type="button"
      >
        {isDesktopSidebarOpen ? (
          <PanelLeftClose aria-hidden="true" className="size-5" />
        ) : (
          <PanelLeftOpen aria-hidden="true" className="size-5" />
        )}
      </button>
      <main
        className={`min-h-dvh w-full max-w-full overflow-x-clip transition-[margin-left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[margin-left,width] motion-reduce:transition-none ${
          isDesktopSidebarOpen
            ? "lg:ml-72 lg:w-[calc(100%-18rem)]"
            : "lg:ml-0 lg:w-full"
        }`}
      >
        <DashboardNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
        />
        {children}
      </main>
    </div>
  );
};
