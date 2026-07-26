import { LoaderCircle } from "lucide-react";

export const MeetingDetailLoading = () => {
  return (
    <div className="grid min-h-[calc(100dvh-4rem)] place-items-center bg-[#f6f8f7] px-5 py-12 dark:bg-[#0d0c12] lg:min-h-[calc(100dvh-4.5rem)]">
      <div
        aria-label="Loading meeting"
        aria-live="polite"
        className="w-full max-w-sm rounded-2xl border border-zinc-200/80 bg-white px-8 py-10 text-center shadow-[0_24px_70px_-35px_rgba(5,150,105,.35)] dark:border-white/10 dark:bg-white/5"
        role="status"
      >
        <LoaderCircle className="mx-auto size-8 animate-spin text-emerald-600 dark:text-emerald-400" />
        <h2 className="mt-5 text-xl font-bold text-zinc-950 dark:text-zinc-100">
          Loading Meeting
        </h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          This may take a few seconds
        </p>
      </div>
    </div>
  );
};
