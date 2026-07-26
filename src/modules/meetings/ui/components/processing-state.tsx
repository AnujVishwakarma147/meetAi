"use client";

import { EmptyState } from "@/components/empty-state";

export const ProcessingState = () => {
  return (
    <EmptyState
      className="mt-8  rounded-3xl border border-zinc-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
      description="The meeting has ended. Your recording, transcript, and AI summary are being prepared."
      imageAlt="Meeting is being processed"
      imageSrc="/processing.svg"
      title="Meeting is processing"
    />
  );
};
