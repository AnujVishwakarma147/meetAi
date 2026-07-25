
import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/session";
import { HomeView } from "@/modules/home/ui/views/home-view";

const Page = async () => {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <HomeView userName={session.user.name} />
  );
};

export default Page;
