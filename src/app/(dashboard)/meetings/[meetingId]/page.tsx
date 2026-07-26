import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { MeetingIdView } from "@/modules/meetings/ui/views/meeting-id-view";
import { getQueryClient, trpc } from "@/trpc/server";

interface PageProps {
  params: Promise<{
    meetingId: string;
  }>;
}

const Page = async ({ params }: PageProps) => {
  const { meetingId } = await params;
  const queryClient = getQueryClient();

  await Promise.all([
    queryClient.prefetchQuery(
      trpc.meetings.getOne.queryOptions({ id: meetingId }),
    ),
    queryClient.prefetchQuery(trpc.agents.getMany.queryOptions()),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MeetingIdView meetingId={meetingId} />
    </HydrationBoundary>
  );
};

export default Page;
