import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getQueryClient, trpc } from "@/trpc/server";
import { AgentsView } from "@/modules/agents/ui/views/agent-view";

interface PageProps {
  searchParams: Promise<{
    create?: string | string[];
  }>;
}

const Page = async ({ searchParams }: PageProps) => {
  const { create } = await searchParams;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(trpc.agents.getMany.queryOptions());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AgentsView openCreateAgent={create === "1"} />
    </HydrationBoundary>
  );
};

export default Page;
