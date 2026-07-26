import { Bot, Video } from "lucide-react";
import Link from "next/link";

interface HomeViewProps {
  userName: string;
}

export const HomeView = ({ userName }: HomeViewProps) => {
  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] text-zinc-950 transition-colors dark:bg-[#0d0c12] dark:text-zinc-100 lg:min-h-[calc(100dvh-4.5rem)]">
      <div className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <div>
            <div>
              <p className="text-sm font-semibold text-emerald-700">Dashboard</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                Welcome back, {userName}
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Manage your meetings and AI agents from one place.
              </p>
            </div>
          </div>

          <section className="mt-9 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_16px_45px_-32px_rgba(6,39,31,.35)] dark:border-white/10 dark:bg-white/5">
              <span className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Video className="size-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold">Your meetings</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Create a meeting and let Meet.AI capture notes, summaries, and action items.
              </p>
              <Link
                className="mt-6 inline-flex h-10 items-center rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-700"
                href="/meetings"
              >
                View meetings
              </Link>
            </article>

            <article className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_16px_45px_-32px_rgba(6,39,31,.35)] dark:border-white/10 dark:bg-white/5">
              <span className="grid size-11 place-items-center rounded-2xl bg-lime-50 text-lime-700">
                <Bot className="size-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold">AI agents</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Configure specialized agents to join, understand, and organize your conversations.
              </p>
              <Link
                className="mt-6 inline-flex h-10 items-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800 dark:border-white/10 dark:bg-white/5 dark:hover:bg-orange-400/10 dark:hover:text-orange-300"
                href="/agents"
              >
                View agents
              </Link>
            </article>
          </section>

          <section className="mt-5 rounded-3xl border border-dashed border-emerald-200 bg-white/70 px-6 py-14 text-center dark:border-emerald-400/20 dark:bg-white/3">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-zinc-100 text-zinc-500">
              <Video className="size-6" />
            </span>
            <h2 className="mt-4 text-lg font-bold">
              Your meeting workspace is ready
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Create meetings, assign an AI agent, and review summaries from
              the dedicated meetings workspace.
            </p>
            <Link
              className="mt-5 inline-flex h-10 items-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
              href="/meetings"
            >
              Open meeting workspace
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
};
