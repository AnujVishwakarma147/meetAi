"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Bot, CalendarPlus, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

import { meetingFormSchema } from "../../schemas";
import type { MeetingFormInput } from "../../types";

interface MeetingFormProps {
  agents: Array<{
    id: string;
    name: string;
  }>;
  defaultValues?: MeetingFormInput;
  errorMessage?: string;
  isPending?: boolean;
  onCancel: () => void;
  onSubmit: (values: MeetingFormInput) => void;
  showStatus?: boolean;
  submitLabel: string;
}

export const MeetingForm = ({
  agents,
  defaultValues,
  errorMessage,
  isPending = false,
  onCancel,
  onSubmit,
  showStatus = false,
  submitLabel,
}: MeetingFormProps) => {
  const form = useForm<MeetingFormInput>({
    resolver: zodResolver(meetingFormSchema),
    defaultValues: {
      agentId: defaultValues?.agentId ?? agents[0]?.id ?? "",
      name: defaultValues?.name ?? "",
      status: defaultValues?.status ?? "upcoming",
    },
  });
  const isDisabled = isPending || agents.length === 0;

  return (
    <Form {...form}>
      <form
        className="space-y-5 px-6 pb-6"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-300/10">
          <CalendarPlus className="size-6" />
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-semibold">
                Meeting name
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="off"
                  autoFocus
                  className="h-12 rounded-xl border-zinc-200 px-4 dark:border-white/15 dark:bg-white/5"
                  placeholder="e.g. Weekly product sync"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="agentId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2 text-sm font-semibold">
                <Bot className="size-4 text-emerald-600" />
                AI agent
              </FormLabel>
              <FormControl>
                <NativeSelect
                  className="w-full [&_[data-slot=native-select]]:h-12 [&_[data-slot=native-select]]:rounded-xl [&_[data-slot=native-select]]:border-zinc-200 [&_[data-slot=native-select]]:px-4 dark:[&_[data-slot=native-select]]:border-white/15"
                  disabled={agents.length === 0}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                  ref={field.ref}
                  value={field.value}
                >
                  {agents.length === 0 ? (
                    <NativeSelectOption value="">
                      Create an agent first
                    </NativeSelectOption>
                  ) : (
                    agents.map((agent) => (
                      <NativeSelectOption key={agent.id} value={agent.id}>
                        {agent.name}
                      </NativeSelectOption>
                    ))
                  )}
                </NativeSelect>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {showStatus && (
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-semibold">Status</FormLabel>
                <FormControl>
                  <NativeSelect
                    className="w-full [&_[data-slot=native-select]]:h-12 [&_[data-slot=native-select]]:rounded-xl [&_[data-slot=native-select]]:border-zinc-200 [&_[data-slot=native-select]]:px-4 dark:[&_[data-slot=native-select]]:border-white/15"
                    onBlur={field.onBlur}
                    onChange={field.onChange}
                    ref={field.ref}
                    value={field.value}
                  >
                    <NativeSelectOption value="upcoming">
                      Upcoming
                    </NativeSelectOption>
                    <NativeSelectOption value="active">Active</NativeSelectOption>
                    <NativeSelectOption value="processing">
                      Processing
                    </NativeSelectOption>
                    <NativeSelectOption value="completed">
                      Completed
                    </NativeSelectOption>
                    <NativeSelectOption value="cancelled">
                      Cancelled
                    </NativeSelectOption>
                  </NativeSelect>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {agents.length === 0 && (
          <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300">
            You need at least one AI agent before creating a meeting.
          </p>
        )}

        {errorMessage && (
          <p
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
            role="alert"
          >
            {errorMessage}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 border-t border-zinc-100 pt-5 dark:border-white/10">
          <Button
            className="h-11 cursor-pointer rounded-xl px-5"
            disabled={isPending}
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            className="h-11 cursor-pointer rounded-xl bg-emerald-600 px-6 font-semibold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700"
            disabled={isDisabled}
            type="submit"
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {isPending ? "Saving..." : submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  );
};
