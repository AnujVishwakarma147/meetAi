"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ResponsiveDialog } from "@/components/responsive-dialog";
import { useTRPC } from "@/trpc/client";

import type { CreateAgentInput } from "../../types";

import { AgentForm } from "./agent-form";

interface NewAgentDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export const NewAgentDialog = ({
  onOpenChange,
  open,
}: NewAgentDialogProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const createAgent = useMutation(
    trpc.agents.create.mutationOptions({
      onSuccess: (createdAgent) => {
        queryClient.setQueryData(
          trpc.agents.getMany.queryKey(),
          (currentAgents) => [
            createdAgent,
            ...(currentAgents ?? []).filter(
              (agent) => agent.id !== createdAgent.id,
            ),
          ],
        );
        onOpenChange(false);
        toast.success(`${createdAgent.name} is ready to use.`);
        void queryClient.invalidateQueries(
          trpc.agents.getMany.queryFilter(),
        );
      },
      onError: (error) => {
        toast.error(error.message || "Unable to create agent. Try again.");
      },
    }),
  );

  const handleSubmit = (values: CreateAgentInput) => {
    createAgent.mutate(values);
  };

  return (
    <ResponsiveDialog
      className="gap-0 overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-[0_30px_100px_-25px_rgba(5,150,105,.35)] ring-1 ring-emerald-950/10 dark:bg-[#121914] dark:text-zinc-100 dark:ring-emerald-400/15 sm:max-w-xl"
      description="Create a specialized AI agent for your meetings."
      headerClassName="bg-linear-to-br from-emerald-50 via-white to-teal-50 px-6 pb-4 pt-5 text-left dark:from-emerald-500/10 dark:via-[#121914] dark:to-teal-500/10"
      onOpenChange={onOpenChange}
      open={open}
      title="New Agent"
    >
      <AgentForm
        errorMessage={createAgent.error?.message}
        isPending={createAgent.isPending}
        key={open ? "new-agent-open" : "new-agent-closed"}
        onCancel={() => onOpenChange(false)}
        onSubmit={handleSubmit}
      />
    </ResponsiveDialog>
  );
};
