import Link from "next/link";
import { ArrowLeft, Gem, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata = {
  description: "Meet.AI workspace plan and upcoming premium capabilities.",
  title: "Upgrade",
};

export default function UpgradePage() {
  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
      <main className="mx-auto max-w-3xl">
        <Button
          className="mb-6"
          nativeButton={false}
          render={<Link href="/" />}
          variant="ghost"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Dashboard
        </Button>

        <section className="relative overflow-hidden rounded-3xl border border-violet-200/70 bg-white p-7 shadow-[0_28px_80px_-45px_rgba(109,40,217,.45)] dark:border-violet-400/15 dark:bg-white/5 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-violet-300/15 blur-3xl" />
          <span className="relative grid size-14 place-items-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
            <Gem aria-hidden="true" className="size-6" />
          </span>
          <p className="relative mt-6 flex items-center gap-2 text-sm font-semibold text-violet-700 dark:text-violet-300">
            <Sparkles aria-hidden="true" className="size-4" />
            Premium workspace
          </p>
          <h1 className="relative mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            More Meet.AI capabilities are on the way
          </h1>
          <p className="relative mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400">
            Billing is not enabled yet, so you will never be charged from this
            screen. Continue using the current workspace while premium meeting
            history, storage, and collaboration features are prepared.
          </p>
          <div className="relative mt-7 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
            Current plan: Free
          </div>
        </section>
      </main>
    </div>
  );
}
