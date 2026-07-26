"use client";

import { EmptyState } from "@/components/empty-state";

export const CancelledState = () => {
  return (
    <EmptyState
      className="mt-8 min-h-120 rounded-3xl border border-zinc-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
      description="This meeting was cancelled. You can edit the meeting details to schedule it again."
      imageAlt="Meeting was cancelled"
      imageSrc="/cancelled.svg"
      title="Meeting cancelled"
    />
  );
};
