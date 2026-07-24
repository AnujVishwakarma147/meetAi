import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { DashboardSidebar } from "@/modules/dashboard/ui/components/dashboard-sidebar";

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
    <div className="min-h-dvh bg-[#f6f8f7]">
      <DashboardSidebar
        userEmail={session.user.email}
        userImage={session.user.image}
        userName={session.user.name}
      />
      <main className="min-h-dvh lg:ml-72">{children}</main>
    </div>
  );
};

export default DashboardLayout;
