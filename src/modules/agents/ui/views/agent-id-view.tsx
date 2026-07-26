"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bot,
  CalendarDays,
  ChevronRight,
  MoreVertical,
  Pencil,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ConfirmationDialog } from "@/components/confirmation-dialog";
import { ErrorState } from "@/components/error-state";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { LoadingState } from "@/components/loading-state";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useConfirm } from "@/hooks/use-confirm";
import { useTRPC } from "@/trpc/client";

import { UpdateAgentDialog } from "../components/update-agent-dialog";

interface AgentIdViewProps {
  agentId: string;
}

const formatDate = (value: Date | string) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

export const AgentIdView = ({ agentId }: AgentIdViewProps) => {
  const trpc = useTRPC();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { data: agent, isError, isLoading, refetch } = useQuery(
    trpc.agents.getOne.queryOptions({ id: agentId }),
  );
  const removeAgent = useMutation(
    trpc.agents.remove.mutationOptions({
      onSuccess: (deletedAgent) => {
        queryClient.setQueryData(
          trpc.agents.getMany.queryKey(),
          (currentAgents) =>
            currentAgents?.filter(
              (currentAgent) => currentAgent.id !== deletedAgent.id,
            ),
        );
        queryClient.removeQueries(
          trpc.agents.getOne.queryFilter({ id: deletedAgent.id }),
        );
        toast.success(`${deletedAgent.name} was deleted.`);
        router.push("/agents");
        router.refresh();
      },
      onError: (error) => {
        toast.error(error.message || "Unable to delete agent. Try again.");
      },
    }),
  );
  const {
    cancel: cancelDelete,
    confirm: confirmDelete,
    isOpen: isDeleteOpen,
    proceed: proceedDelete,
  } = useConfirm();

  const handleDelete = async () => {
    const confirmed = await confirmDelete();

    if (!confirmed) {
      return;
    }

    removeAgent.mutate({ id: agentId });
  };

  if (isLoading) {
    return (
      <LoadingState
        description="This may take a few seconds"
        title="Loading Agent"
      />
    );
  }

  if (isError || !agent) {
    return (
      <ErrorState
        description="This agent may have been deleted, or you may not have access to it."
        onRetry={() => void refetch()}
        title="Unable to load agent"
      />
    );
  }

  return (
    <>
      <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 transition-colors dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-6xl">
          <header className="flex items-start justify-between gap-5">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 text-lg"
            >
              <Link
                className="shrink-0 font-medium text-zinc-500 transition hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-300"
                href="/agents"
              >
                My Agents
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="size-5 shrink-0 text-zinc-400"
              />
              <h1 className="truncate font-bold text-zinc-950 dark:text-zinc-100">
                {agent.name}
              </h1>
            </nav>

            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Agent actions"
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
                className="w-40 rounded-xl p-1.5"
                sideOffset={8}
              >
                <DropdownMenuItem
                  className="cursor-pointer gap-2 rounded-lg px-3 py-2"
                  onClick={() => setIsEditOpen(true)}
                >
                  <Pencil className="size-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer gap-2 rounded-lg px-3 py-2"
                  disabled={removeAgent.isPending}
                  onClick={() => void handleDelete()}
                  variant="destructive"
                >
                  <Trash2 className="size-4" />
                  {removeAgent.isPending ? "Deleting..." : "Delete"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          <section className="mt-8 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-[0_24px_80px_-45px_rgba(5,150,105,.4)] dark:border-white/10 dark:bg-white/5">
            <div className="relative overflow-hidden bg-linear-to-br from-[#0c3327] via-[#12613f] to-[#0b8d50] px-6 py-8 text-white sm:px-8">
              <div className="absolute -right-16 -top-24 size-64 rounded-full bg-emerald-300/20 blur-3xl" />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="w-fit rounded-3xl bg-white p-1.5 shadow-xl shadow-emerald-950/30">
                  <GeneratedAvatar
                    className="size-20 border-0 bg-emerald-50 sm:size-24"
                    seed={agent.name}
                    variant="botttsNeutral"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-100">
                    <Sparkles className="size-4" />
                    AI meeting agent
                  </div>
                  <h2 className="mt-2 truncate text-2xl font-bold sm:text-3xl">
                    {agent.name}
                  </h2>
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
                    <CalendarDays className="size-4" />
                    Updated {formatDate(agent.updatedAt)}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_17rem]">
              <div>
                <div className="flex items-center gap-2">
                  <Bot className="size-5 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="font-bold">Instructions</h3>
                </div>
                <p className="mt-3 whitespace-pre-wrap rounded-2xl border border-zinc-100 bg-zinc-50/80 p-5 text-sm leading-7 text-zinc-600 dark:border-white/8 dark:bg-black/10 dark:text-zinc-300">
                  {agent.instructions}
                </p>
              </div>

              <aside className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 dark:border-emerald-400/15 dark:bg-emerald-400/5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Agent status
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                  </span>
                  Ready for meetings
                </div>
                <p className="mt-4 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                  This agent will follow these instructions whenever it joins a
                  meeting.
                </p>
              </aside>
            </div>
          </section>
        </div>
      </div>

      <UpdateAgentDialog
        agent={agent}
        onOpenChange={setIsEditOpen}
        open={isEditOpen}
      />

      <ConfirmationDialog
        description={
          <>
            This action will permanently delete{" "}
            <strong className="font-semibold text-zinc-700 dark:text-zinc-200">
              {agent.name}
            </strong>
            . This cannot be undone.
          </>
        }
        onCancel={cancelDelete}
        onConfirm={proceedDelete}
        open={isDeleteOpen}
        title="Are you sure?"
      />
    </>
  );
};
