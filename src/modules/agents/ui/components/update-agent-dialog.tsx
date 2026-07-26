"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { GeneratedAvatar } from "@/components/generated-avatar";
import { ResponsiveDialog } from "@/components/responsive-dialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTRPC } from "@/trpc/client";

import { createAgentSchema } from "../../schemas";
import type { CreateAgentInput } from "../../types";

interface EditableAgent {
  id: string;
  instructions: string;
  name: string;
  updatedAt: Date | string;
}

interface UpdateAgentDialogProps {
  agent: EditableAgent;
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

interface UpdateAgentFormProps {
  agent: EditableAgent;
  errorMessage?: string;
  isPending: boolean;
  onCancel: () => void;
  onSubmit: (values: CreateAgentInput) => void;
}

const UpdateAgentForm = ({
  agent,
  errorMessage,
  isPending,
  onCancel,
  onSubmit,
}: UpdateAgentFormProps) => {
  const form = useForm<CreateAgentInput>({
    resolver: zodResolver(createAgentSchema),
    defaultValues: {
      instructions: agent.instructions,
      name: agent.name,
    },
  });
  const agentName =
    useWatch({ control: form.control, name: "name" }).trim() || agent.name;

  return (
    <Form {...form}>
      <form
        className="px-8 pb-8 pt-5"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <GeneratedAvatar
          className="mb-5 size-20 border-0 bg-emerald-50 shadow-sm"
          seed={agentName}
          variant="botttsNeutral"
        />

        <div className="space-y-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="gap-2">
                <FormLabel className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Name
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="off"
                    autoFocus
                    className="h-12 rounded-xl border-zinc-200 bg-white px-4 text-base shadow-sm focus-visible:border-zinc-400 focus-visible:ring-zinc-300/40 dark:border-white/15 dark:bg-white/5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="instructions"
            render={({ field }) => (
              <FormItem className="gap-2">
                <FormLabel className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Instructions
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    className="min-h-24 resize-y rounded-xl border-zinc-300 bg-white px-4 py-3 text-base leading-6 shadow-sm focus-visible:border-zinc-500 focus-visible:ring-2 focus-visible:ring-zinc-300 dark:border-white/20 dark:bg-white/5"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {errorMessage && (
          <p
            className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600"
            role="alert"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between">
          <Button
            className="h-11 cursor-pointer rounded-xl px-5 text-base font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10"
            disabled={isPending}
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            className="h-12 cursor-pointer rounded-xl bg-emerald-600 px-6 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700"
            disabled={isPending}
            type="submit"
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {isPending ? "Updating..." : "Update"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export const UpdateAgentDialog = ({
  agent,
  onOpenChange,
  open,
}: UpdateAgentDialogProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const updateAgent = useMutation(
    trpc.agents.update.mutationOptions({
      onSuccess: (updatedAgent) => {
        queryClient.setQueryData(
          trpc.agents.getOne.queryKey({ id: updatedAgent.id }),
          updatedAgent,
        );
        queryClient.setQueryData(
          trpc.agents.getMany.queryKey(),
          (currentAgents) =>
            currentAgents?.map((currentAgent) =>
              currentAgent.id === updatedAgent.id
                ? updatedAgent
                : currentAgent,
            ),
        );
        onOpenChange(false);
        toast.success(`${updatedAgent.name} was updated.`);
        void queryClient.invalidateQueries(
          trpc.agents.getMany.queryFilter(),
        );
        void queryClient.invalidateQueries(
          trpc.agents.getOne.queryFilter({ id: updatedAgent.id }),
        );
      },
      onError: (error) => {
        toast.error(error.message || "Unable to update agent. Try again.");
      },
    }),
  );

  const handleSubmit = (values: CreateAgentInput) => {
    updateAgent.mutate({
      id: agent.id,
      ...values,
    });
  };

  return (
    <ResponsiveDialog
      className="gap-0 overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl ring-1 ring-black/5 *:data-[slot=dialog-close]:right-5 *:data-[slot=dialog-close]:top-5 dark:bg-[#151817] dark:text-zinc-100 dark:ring-white/10 sm:max-w-2xl"
      description="Edit the agent details"
      headerClassName="px-8 pb-0 pt-8 text-left [&_[data-slot=dialog-description]]:mt-1 [&_[data-slot=dialog-description]]:text-base [&_[data-slot=dialog-title]]:text-2xl [&_[data-slot=dialog-title]]:font-bold"
      onOpenChange={onOpenChange}
      open={open}
      overlayClassName="bg-black/40 supports-backdrop-filter:backdrop-blur-none"
      title="Edit Agent"
    >
      {open && (
        <UpdateAgentForm
          agent={agent}
          errorMessage={updateAgent.error?.message}
          isPending={updateAgent.isPending}
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
        />
      )}
    </ResponsiveDialog>
  );
};
