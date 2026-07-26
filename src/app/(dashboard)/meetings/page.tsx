import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { MeetingsView } from "@/modules/meetings/ui/views/meetings-view";
import { getQueryClient, trpc } from "@/trpc/server";

const Page = async () => {
  const queryClient = getQueryClient();

  await Promise.all([
    queryClient.prefetchQuery(trpc.meetings.getMany.queryOptions()),
    queryClient.prefetchQuery(trpc.agents.getMany.queryOptions()),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MeetingsView />
    </HydrationBoundary>
  );
};

export default Page;
