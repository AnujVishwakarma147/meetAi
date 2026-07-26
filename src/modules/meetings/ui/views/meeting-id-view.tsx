"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bot,
  CalendarDays,
  ChevronRight,
  Clock3,
  FileText,
  Link2,
  MoreVertical,
  Pencil,
  Trash2,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { ErrorState } from "@/components/error-state";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConfirm } from "@/hooks/use-confirm";
import { useTRPC } from "@/trpc/client";

import { CancelledState } from "../components/cancelled-state";
import { MeetingDetailLoading } from "../components/meeting-detail-loading";
import { MeetingStatusBadge } from "../components/meeting-status-badge";
import { ProcessingState } from "../components/processing-state";
import { UpdateMeetingDialog } from "../components/update-meeting-dialog";
import { UpcomingState } from "../components/upcoming-state";

interface MeetingIdViewProps {
  meetingId: string;
}

const formatDateTime = (value: Date | string | null) => {
  if (!value) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

export const MeetingIdView = ({ meetingId }: MeetingIdViewProps) => {
  const trpc = useTRPC();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const {
    cancel: cancelDelete,
    confirm: confirmDelete,
    isOpen: isDeleteOpen,
    proceed: proceedDelete,
  } = useConfirm();
  const { data: meeting, isError, isLoading, refetch } = useQuery(
    trpc.meetings.getOne.queryOptions({ id: meetingId }),
  );
  const removeMeeting = useMutation(
    trpc.meetings.remove.mutationOptions({
      onSuccess: (deletedMeeting) => {
        queryClient.setQueryData(
          trpc.meetings.getMany.queryKey(),
          (currentMeetings) =>
            currentMeetings?.filter(
              (currentMeeting) => currentMeeting.id !== deletedMeeting.id,
            ),
        );
        queryClient.removeQueries(
          trpc.meetings.getOne.queryFilter({ id: deletedMeeting.id }),
        );
        toast.success(`${deletedMeeting.name} was deleted.`);
        router.push("/meetings");
        router.refresh();
      },
      onError: (error) => {
        toast.error(error.message || "Unable to delete meeting. Try again.");
      },
    }),
  );
  const startMeeting = useMutation(
    trpc.meetings.update.mutationOptions({
      onSuccess: (updatedMeeting) => {
        queryClient.setQueryData(
          trpc.meetings.getOne.queryKey({ id: updatedMeeting.id }),
          (currentMeeting) =>
            currentMeeting
              ? { ...currentMeeting, ...updatedMeeting }
              : {
                  ...updatedMeeting,
                  agentName: meeting?.agentName ?? "AI agent",
                },
        );
        queryClient.setQueryData(
          trpc.meetings.getMany.queryKey(),
          (currentMeetings) =>
            currentMeetings?.map((currentMeeting) =>
              currentMeeting.id === updatedMeeting.id
                ? { ...currentMeeting, ...updatedMeeting }
                : currentMeeting,
            ),
        );
        toast.success(`${updatedMeeting.name} is now active.`);
        void queryClient.invalidateQueries(
          trpc.meetings.getMany.queryFilter(),
        );
      },
      onError: (error) => {
        toast.error(error.message || "Unable to start meeting. Try again.");
      },
    }),
  );

  const handleDelete = async () => {
    const confirmed = await confirmDelete();

    if (confirmed) {
      removeMeeting.mutate({ id: meetingId });
    }
  };

  const handleStart = () => {
    if (!meeting) {
      return;
    }

    startMeeting.mutate({
      agentId: meeting.agentId,
      id: meeting.id,
      name: meeting.name,
      status: "active",
    });
  };

  if (isLoading) {
    return <MeetingDetailLoading />;
  }

  if (isError || !meeting) {
    return (
      <ErrorState
        description="This meeting may have been deleted, or you may not have access to it."
        onRetry={() => void refetch()}
        title="Unable to load meeting"
      />
    );
  }

  return (
    <>
      <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-6xl">
          <header className="flex items-start justify-between gap-5">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 text-lg"
            >
              <Link
                className="shrink-0 font-medium text-zinc-500 transition hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-300"
                href="/meetings"
              >
                My Meetings
              </Link>
              <ChevronRight className="size-5 shrink-0 text-zinc-400" />
              <h1 className="truncate font-bold">{meeting.name}</h1>
            </nav>

            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Meeting actions"
                render={
                  <Button
                    className="size-10 cursor-pointer rounded-xl"
                    size="icon"
                    variant="ghost"
                  />
                }
              >
                <MoreVertical className="size-5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-44 rounded-xl p-1.5"
                sideOffset={8}
              >
                <DropdownMenuItem
                  className="cursor-pointer gap-2 rounded-lg px-3 py-2"
                  onClick={() => setIsEditOpen(true)}
                >
                  <Pencil className="size-4" />
                  Edit meeting
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer gap-2 rounded-lg px-3 py-2"
                  disabled={removeMeeting.isPending}
                  onClick={() => void handleDelete()}
                  variant="destructive"
                >
                  <Trash2 className="size-4" />
                  {removeMeeting.isPending ? "Deleting..." : "Delete meeting"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          {meeting.status === "upcoming" ? (
            <UpcomingState
              isPending={startMeeting.isPending}
              onStart={handleStart}
            />
          ) : meeting.status === "processing" ? (
            <ProcessingState />
          ) : meeting.status === "cancelled" ? (
            <CancelledState />
          ) : (
          <section className="mt-8 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_24px_80px_-45px_rgba(5,150,105,.4)] dark:border-white/10 dark:bg-white/5">
            <div className="relative overflow-hidden bg-linear-to-br from-[#0b3026] via-[#106042] to-[#0a8d52] px-6 py-8 text-white sm:px-8">
              <div className="absolute -right-20 -top-28 size-72 rounded-full bg-emerald-200/20 blur-3xl" />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/95 text-emerald-700 shadow-xl sm:size-20">
                  <Video className="size-8" />
                </span>
                <div className="min-w-0 flex-1">
                  <MeetingStatusBadge
                    className="border-white/20 bg-white/15 text-white"
                    status={meeting.status}
                  />
                  <h2 className="mt-3 truncate text-2xl font-bold sm:text-3xl">
                    {meeting.name}
                  </h2>
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
                    <Bot className="size-4" />
                    Managed by {meeting.agentName}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_20rem]">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="size-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="font-bold">AI summary</h3>
                  </div>
                  <div className="mt-3 min-h-32 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-5 text-sm leading-7 text-zinc-600 dark:border-white/8 dark:bg-black/10 dark:text-zinc-300">
                    {meeting.summary ??
                      "The AI-generated summary will appear here after the meeting is completed."}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <Link2 className="size-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="font-bold">Meeting assets</h3>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {meeting.recordingUrl ? (
                      <a
                        className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-white/10 dark:bg-white/5 dark:text-emerald-300"
                        href={meeting.recordingUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Open recording
                      </a>
                    ) : (
                      <span className="rounded-xl border border-dashed border-zinc-200 px-4 py-3 text-sm text-zinc-400 dark:border-white/10">
                        Recording not available
                      </span>
                    )}
                    {meeting.transcriptUrl ? (
                      <a
                        className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-white/10 dark:bg-white/5 dark:text-emerald-300"
                        href={meeting.transcriptUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Open transcript
                      </a>
                    ) : (
                      <span className="rounded-xl border border-dashed border-zinc-200 px-4 py-3 text-sm text-zinc-400 dark:border-white/10">
                        Transcript not available
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <aside className="h-fit rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-white/10 dark:bg-black/10">
                <h3 className="font-bold">Meeting details</h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      <CalendarDays className="size-3.5" />
                      Created
                    </dt>
                    <dd className="mt-1.5 font-medium">
                      {formatDateTime(meeting.createdAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      <Clock3 className="size-3.5" />
                      Started
                    </dt>
                    <dd className="mt-1.5 font-medium">
                      {formatDateTime(meeting.startedAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      <Clock3 className="size-3.5" />
                      Ended
                    </dt>
                    <dd className="mt-1.5 font-medium">
                      {formatDateTime(meeting.endedAt)}
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>
          )}
        </div>
      </div>

      <UpdateMeetingDialog
        meeting={meeting}
        onOpenChange={setIsEditOpen}
        open={isEditOpen}
      />

      <ConfirmationDialog
        description={
          <>
            This will permanently delete{" "}
            <strong className="font-semibold text-zinc-700 dark:text-zinc-200">
              {meeting.name}
            </strong>
            . This action cannot be undone.
          </>
        }
        onCancel={cancelDelete}
        onConfirm={proceedDelete}
        open={isDeleteOpen}
        title="Delete this meeting?"
      />
    </>
  );
};
