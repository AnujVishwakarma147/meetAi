import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/session";
import { DashboardShell } from "@/modules/dashboard/ui/components/dashboard-shell";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = async ({ children }: DashboardLayoutProps) => {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <DashboardShell
      userEmail={session.user.email}
      userImage={session.user.image}
      userName={session.user.name}
    >
      {children}
    </DashboardShell>
  );
};

export default DashboardLayout;
