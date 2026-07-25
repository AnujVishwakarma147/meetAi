import { Skeleton } from "@/components/ui/skeleton";

import { AgentsListHeader } from "./agents-list-header";

export const AgentsLoading = () => {
  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <AgentsListHeader />

        <div aria-label="Loading agents" aria-live="polite" role="status">
          <span className="sr-only">Loading agents</span>
          <div className="mt-6 flex items-center justify-between gap-4">
            <Skeleton className="h-11 w-full max-w-sm rounded-xl" />
            <Skeleton className="hidden h-5 w-20 sm:block" />
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white dark:border-white/10 dark:bg-white/5">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                className="flex h-22 items-center gap-3 border-b border-zinc-100 px-5 last:border-0 dark:border-white/8"
                key={index}
              >
                <Skeleton className="size-11 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-full max-w-sm" />
                </div>
                <Skeleton className="h-7 w-24 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
