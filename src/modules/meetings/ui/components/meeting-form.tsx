"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronsUpDown, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";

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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

import { meetingFormSchema } from "../../schemas";
import type { MeetingFormInput } from "../../types";

import { AgentPickerDialog } from "./agent-picker-dialog";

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
  const router = useRouter();
  const [isAgentPickerOpen, setIsAgentPickerOpen] = useState(false);
  const form = useForm<MeetingFormInput>({
    resolver: zodResolver(meetingFormSchema),
    defaultValues: {
      agentId: defaultValues?.agentId ?? agents[0]?.id ?? "",
      name: defaultValues?.name ?? "",
      status: defaultValues?.status ?? "upcoming",
    },
  });
  const isDisabled = isPending || agents.length === 0;
  const selectedAgentId = useWatch({
    control: form.control,
    name: "agentId",
  });
  const selectedAgent = agents.find(
    (agent) => agent.id === selectedAgentId,
  );

  return (
    <Form {...form}>
      <form
        className="space-y-5 px-8 pb-8"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium">Name</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="off"
                  autoFocus
                  className="h-12 rounded-xl border-zinc-200 bg-white px-4 text-base shadow-none placeholder:text-zinc-400 dark:border-white/15 dark:bg-white/5"
                  placeholder="e.g. Math Consultations"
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
              <FormLabel className="text-base font-medium">Agent</FormLabel>
              <FormControl>
                <Button
                  aria-expanded={isAgentPickerOpen}
                  aria-haspopup="dialog"
                  className="h-12 w-full justify-between rounded-xl border-zinc-200 bg-zinc-50 px-4 text-left text-base font-normal hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
                  disabled={agents.length === 0}
                  onClick={() => setIsAgentPickerOpen(true)}
                  ref={field.ref}
                  type="button"
                  variant="outline"
                >
                  {selectedAgent ? (
                    <span className="flex min-w-0 items-center gap-3">
                      <GeneratedAvatar
                        className="size-8 shrink-0"
                        seed={selectedAgent.name}
                        variant="botttsNeutral"
                      />
                      <span className="truncate">{selectedAgent.name}</span>
                    </span>
                  ) : (
                    <span className="text-zinc-400">
                      {agents.length === 0
                        ? "Create an agent first"
                        : "Select an agent"}
                    </span>
                  )}
                  <ChevronsUpDown className="size-4 shrink-0 text-zinc-500" />
                </Button>
              </FormControl>
              <FormMessage />

              <AgentPickerDialog
                agents={agents}
                onCreateAgent={() => router.push("/agents?create=1")}
                onOpenChange={setIsAgentPickerOpen}
                onSelect={(agentId) => {
                  field.onChange(agentId);
                  field.onBlur();
                }}
                open={isAgentPickerOpen}
              />

              <p className="px-1 text-sm text-zinc-400">
                Not found what you&apos;re looking for?{" "}
                <button
                  className="cursor-pointer font-medium text-emerald-600 hover:text-emerald-700 hover:underline dark:text-emerald-400"
                  onClick={() => router.push("/agents?create=1")}
                  type="button"
                >
                  Create new agent
                </button>
              </p>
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
                    className="w-full **:data-[slot=native-select]:h-12 **:data-[slot=native-select]:rounded-xl **:data-[slot=native-select]:border-zinc-200 **:data-[slot=native-select]:px-4 dark:**:data-[slot=native-select]:border-white/15"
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

        <div className="flex items-center justify-between pt-1">
          <Button
            className="h-12 cursor-pointer rounded-xl px-5 text-base font-medium"
            disabled={isPending}
            onClick={onCancel}
            type="button"
            variant="ghost"
          >
            Cancel
          </Button>
          <Button
            className="h-12 cursor-pointer rounded-xl bg-emerald-600 px-6 text-base font-medium text-white hover:bg-emerald-700"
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
