"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ResponsiveDialog } from "@/components/responsive-dialog";
import { useTRPC } from "@/trpc/client";

import type { MeetingFormInput } from "../../types";

import { MeetingForm } from "./meeting-form";

interface NewMeetingDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export const NewMeetingDialog = ({
  onOpenChange,
  open,
}: NewMeetingDialogProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { data: agents = [] } = useQuery(trpc.agents.getMany.queryOptions());
  const createMeeting = useMutation(
    trpc.meetings.create.mutationOptions({
      onSuccess: (createdMeeting, variables) => {
        const selectedAgent = agents.find(
          (agent) => agent.id === variables.agentId,
        );

        queryClient.setQueryData(
          trpc.meetings.getMany.queryKey(),
          (currentMeetings) => [
            {
              ...createdMeeting,
              agentName: selectedAgent?.name ?? "AI agent",
            },
            ...(currentMeetings ?? []).filter(
              (meeting) => meeting.id !== createdMeeting.id,
            ),
          ],
        );
        onOpenChange(false);
        toast.success(`${createdMeeting.name} was created.`);
        void queryClient.invalidateQueries(
          trpc.meetings.getMany.queryFilter(),
        );
      },
      onError: (error) => {
        toast.error(error.message || "Unable to create meeting. Try again.");
      },
    }),
  );

  const handleSubmit = (values: MeetingFormInput) => {
    createMeeting.mutate({
      agentId: values.agentId,
      name: values.name,
    });
  };

  return (
    <ResponsiveDialog
      className="gap-0 overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl ring-1 ring-black/5 [&>[data-slot=dialog-close]]:right-5 [&>[data-slot=dialog-close]]:top-5 [&>[data-slot=dialog-close]]:size-8 dark:bg-[#151817] dark:ring-white/10 sm:max-w-[672px]"
      description="Create a new meeting"
      headerClassName="px-8 pb-5 pt-8 text-left [&_[data-slot=dialog-description]]:text-base [&_[data-slot=dialog-title]]:text-2xl [&_[data-slot=dialog-title]]:font-bold"
      onOpenChange={onOpenChange}
      open={open}
      overlayClassName="bg-black/35"
      title="New Meeting"
    >
      {open && (
        <MeetingForm
          agents={agents}
          errorMessage={createMeeting.error?.message}
          isPending={createMeeting.isPending}
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
          submitLabel="Create"
        />
      )}
    </ResponsiveDialog>
  );
};
