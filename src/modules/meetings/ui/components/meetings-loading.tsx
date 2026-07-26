import { LoaderCircle, Plus, Search } from "lucide-react";

export const MeetingsLoading = () => {
  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              Workspace
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              My Meetings
            </h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Plan conversations and review AI-generated meeting insights.
            </p>
          </div>
          <div className="flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-semibold text-white opacity-70 sm:w-auto">
            <Plus className="size-4" />
            New Meeting
          </div>
        </header>

        <div className="mt-7 flex h-11 w-full max-w-sm items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-3 text-zinc-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
          <Search aria-hidden="true" className="size-4" />
          <span className="text-sm">Filter by meeting name</span>
        </div>

        <div
          aria-label="Loading meetings"
          aria-live="polite"
          className="grid min-h-[calc(100dvh-20rem)] place-items-center py-10"
          role="status"
        >
          <div className="w-full max-w-sm rounded-2xl border border-zinc-200/80 bg-white px-8 py-10 text-center shadow-[0_24px_70px_-35px_rgba(5,150,105,.35)] dark:border-white/10 dark:bg-white/5">
            <LoaderCircle
              aria-hidden="true"
              className="mx-auto size-8 animate-spin text-emerald-600 dark:text-emerald-400"
            />
            <h2 className="mt-5 text-xl font-bold">Loading Meetings</h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              This may take a few seconds
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
