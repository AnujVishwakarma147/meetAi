import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { DashboardShell } from "@/modules/dashboard/ui/components/dashboard-shell";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = async ({ children }: DashboardLayoutProps) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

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
