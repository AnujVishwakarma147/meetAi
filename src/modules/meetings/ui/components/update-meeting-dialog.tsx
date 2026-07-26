"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ResponsiveDialog } from "@/components/responsive-dialog";
import { useTRPC } from "@/trpc/client";

import type { MeetingFormInput, MeetingStatus } from "../../types";

import { MeetingForm } from "./meeting-form";

interface UpdateMeetingDialogProps {
  meeting: {
    agentId: string;
    id: string;
    name: string;
    status: MeetingStatus;
  };
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export const UpdateMeetingDialog = ({
  meeting,
  onOpenChange,
  open,
}: UpdateMeetingDialogProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { data: agents = [] } = useQuery(trpc.agents.getMany.queryOptions());
  const updateMeeting = useMutation(
    trpc.meetings.update.mutationOptions({
      onSuccess: (updatedMeeting, variables) => {
        const selectedAgent = agents.find(
          (agent) => agent.id === variables.agentId,
        );
        const hydratedMeeting = {
          ...updatedMeeting,
          agentName: selectedAgent?.name ?? "AI agent",
        };

        queryClient.setQueryData(
          trpc.meetings.getOne.queryKey({ id: updatedMeeting.id }),
          hydratedMeeting,
        );
        queryClient.setQueryData(
          trpc.meetings.getMany.queryKey(),
          (currentMeetings) =>
            currentMeetings?.map((currentMeeting) =>
              currentMeeting.id === updatedMeeting.id
                ? hydratedMeeting
                : currentMeeting,
            ),
        );
        onOpenChange(false);
        toast.success(`${updatedMeeting.name} was updated.`);
        void queryClient.invalidateQueries(
          trpc.meetings.getMany.queryFilter(),
        );
        void queryClient.invalidateQueries(
          trpc.meetings.getOne.queryFilter({ id: updatedMeeting.id }),
        );
      },
      onError: (error) => {
        toast.error(error.message || "Unable to update meeting. Try again.");
      },
    }),
  );

  const handleSubmit = (values: MeetingFormInput) => {
    updateMeeting.mutate({
      id: meeting.id,
      ...values,
    });
  };

  return (
    <ResponsiveDialog
      className="gap-0 overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl ring-1 ring-black/5 *:data-[slot=dialog-close]:right-5 *:data-[slot=dialog-close]:top-5 *:data-[slot=dialog-close]:size-8 dark:bg-[#151817] dark:ring-white/10 sm:max-w-2xl"
      description="Change the meeting details, agent, or current status."
      headerClassName="px-8 pb-5 pt-8 text-left [&_[data-slot=dialog-description]]:text-base [&_[data-slot=dialog-title]]:text-2xl [&_[data-slot=dialog-title]]:font-bold"
      onOpenChange={onOpenChange}
      open={open}
      overlayClassName="bg-black/35"
      title="Edit Meeting"
    >
      {open && (
        <MeetingForm
          agents={agents}
          defaultValues={{
            agentId: meeting.agentId,
            name: meeting.name,
            status: meeting.status,
          }}
          errorMessage={updateMeeting.error?.message}
          isPending={updateMeeting.isPending}
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
          showStatus
          submitLabel="Update"
        />
      )}
    </ResponsiveDialog>
  );
};
