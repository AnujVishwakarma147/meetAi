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
  const isMobile = useIsMobile();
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
    <div className="min-h-dvh bg-[#f6f8f7] transition-colors dark:bg-[#0d0c12]">
      <DashboardSidebar
        isDesktopOpen={isDesktopSidebarOpen}
        isMobileOpen={isMobileSidebarOpen}
        onMobileOpenChange={setIsMobileSidebarOpen}
        userEmail={userEmail}
        userImage={userImage}
        userName={userName}
      />
      <main
        className={`min-h-dvh transition-[margin] duration-300 ease-in-out ${
          isDesktopSidebarOpen ? "lg:ml-72" : "lg:ml-0"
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
