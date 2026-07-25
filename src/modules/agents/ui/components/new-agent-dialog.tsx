"use client";

import { ResponsiveDialog } from "@/components/responsive-dialog";

import { AgentForm } from "./agent-form";

interface NewAgentDialogProps {
  onOpenChange: (open: boolean) => void;
  open: boolean;
}

export const NewAgentDialog = ({
  onOpenChange,
  open,
}: NewAgentDialogProps) => {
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
        onCancel={() => onOpenChange(false)}
        onSuccess={() => onOpenChange(false)}
      />
    </ResponsiveDialog>
  );
};
