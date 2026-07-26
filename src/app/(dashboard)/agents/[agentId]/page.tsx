import {
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";

import { AgentIdView } from "@/modules/agents/ui/views/agent-id-view";
import {
  getQueryClient,
  trpc,
} from "@/trpc/server";

interface PageProps {
  params: Promise<{
    agentId: string;
  }>;
}

const Page = async ({ params }: PageProps) => {
  const { agentId } = await params;

  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(
    trpc.agents.getOne.queryOptions({
      id: agentId,
    }),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AgentIdView agentId={agentId} />
    </HydrationBoundary>
  );
};

export default Page;