"use client";

import { Play } from "lucide-react";

import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

interface UpcomingStateProps {
  isPending?: boolean;
  onStart: () => void;
}

export const UpcomingState = ({
  isPending = false,
  onStart,
}: UpcomingStateProps) => {
  return (
    <EmptyState
      action={
        <Button
          className="mt-2 h-11 cursor-pointer rounded-xl bg-emerald-600 px-5 font-semibold text-white hover:bg-emerald-700"
          disabled={isPending}
          onClick={onStart}
          type="button"
        >
          <Play className="size-4 fill-current" />
          {isPending ? "Starting..." : "Start meeting"}
        </Button>
      }
      className="mt-8 min-h-120 rounded-3xl border border-zinc-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
      description="Start this meeting when you are ready. The AI agent will follow the instructions you configured."
      imageAlt="Meeting ready to start"
      imageSrc="/upcoming.svg"
      title="Not started yet"
    />
  );
};
