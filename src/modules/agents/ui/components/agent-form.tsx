"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Bot, Check, Loader2, Sparkles, WandSparkles } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { GeneratedAvatar } from "@/components/generated-avatar";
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

interface AgentFormProps {
  onCancel: () => void;
  onSuccess: () => void;
}

export const AgentForm = ({ onCancel, onSuccess }: AgentFormProps) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const form = useForm<CreateAgentInput>({
    resolver: zodResolver(createAgentSchema),
    defaultValues: {
      name: "",
      instructions: "",
    },
  });
  const agentName =
    useWatch({ control: form.control, name: "name" }).trim() || "New agent";

  const createAgent = useMutation(
    trpc.agents.create.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(
          trpc.agents.getMany.queryFilter(),
        );
        form.reset();
        onSuccess();
      },
    }),
  );

  const onSubmit = (values: CreateAgentInput) => {
    createAgent.mutate(values);
  };

  return (
    <Form {...form}>
      <form
        className="px-5 pb-5 sm:px-6"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="relative mb-4 overflow-hidden rounded-2xl bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-3.5 text-white shadow-lg shadow-indigo-500/20">
          <div className="absolute -right-8 -top-10 size-32 rounded-full bg-cyan-300/25 blur-2xl" />
          <div className="absolute -bottom-12 left-20 size-28 rounded-full bg-fuchsia-200/25 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div className="rounded-2xl bg-white/95 p-1 shadow-xl">
              <GeneratedAvatar
                className="size-14 border-0 bg-indigo-50"
                seed={agentName}
                variant="botttsNeutral"
              />
            </div>
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-cyan-100">
                <Sparkles className="size-3.5" />
                AI-powered teammate
              </div>
              <p className="truncate text-lg font-bold">{agentName}</p>
              <p className="mt-0.5 text-xs text-white/70">
                Ready to learn your meeting workflow
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                <Bot className="size-4 text-indigo-500" />
                Agent name
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="off"
                  autoFocus
                  className="h-12 rounded-xl border-zinc-200 bg-zinc-50/60 px-4 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/15 dark:border-white/10 dark:bg-white/5"
                  placeholder="e.g. Meeting assistant"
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
            <FormItem>
              <FormLabel className="flex items-center gap-2 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                <WandSparkles className="size-4 text-violet-500" />
                Instructions
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  className="min-h-24 resize-none rounded-xl border-zinc-200 bg-zinc-50/60 px-4 py-3 leading-6 focus-visible:border-violet-500 focus-visible:ring-violet-500/15 dark:border-white/10 dark:bg-white/5"
                  placeholder="Describe what this agent should do in your meetings..."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-wrap gap-2">
          {["Summarize", "Action items", "Follow-ups"].map((item) => (
            <span
              className="inline-flex items-center gap-1 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300"
              key={item}
            >
              <Check className="size-3" />
              {item}
            </span>
          ))}
        </div>

        {createAgent.error && (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
            {createAgent.error.message || "Unable to create agent. Try again."}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-zinc-100 pt-4 dark:border-white/10 sm:flex-row sm:justify-end">
          <Button
            className="h-11 cursor-pointer rounded-xl px-5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/8 dark:hover:text-white"
            disabled={createAgent.isPending}
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            className="h-11 cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-6 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700"
            disabled={createAgent.isPending}
            type="submit"
          >
            {createAgent.isPending && <Loader2 className="size-4 animate-spin" />}
            {createAgent.isPending ? "Creating..." : "Create"}
          </Button>
        </div>
        </div>
      </form>
    </Form>
  );
};
