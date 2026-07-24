import { Bot, Video } from "lucide-react";

import { DashboardSidebar } from "@/modules/dashboard/ui/components/dashboard-sidebar";
import { DashboardUserButton } from "@/modules/dashboard/ui/components/dashboard-user-button";

interface HomeViewProps {
  userEmail: string;
  userImage?: string | null;
  userName: string;
}

export const HomeView = ({
  userEmail,
  userImage,
  userName,
}: HomeViewProps) => {
  return (
    <div className="min-h-dvh bg-[#f6f8f7] text-zinc-950">
      <DashboardSidebar
        userEmail={userEmail}
        userImage={userImage}
        userName={userName}
      />

      <main className="min-h-dvh px-5 pb-8 pt-24 sm:px-8 lg:ml-72 lg:px-10 lg:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-700">Dashboard</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">
                Welcome back, {userName}
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Manage your meetings and AI agents from one place.
              </p>
            </div>
            <DashboardUserButton
              userEmail={userEmail}
              userImage={userImage}
              userName={userName}
              variant="sign-out"
            />
          </div>

          <section className="mt-9 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_16px_45px_-32px_rgba(6,39,31,.35)]">
              <span className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Video className="size-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold">Your meetings</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Create a meeting and let Meet.AI capture notes, summaries, and action items.
              </p>
              <button className="mt-6 h-10 rounded-xl bg-[#0d9f55] px-5 text-sm font-semibold text-white shadow-lg shadow-emerald-700/15 transition hover:bg-[#087c43]" type="button">
                Create meeting
              </button>
            </article>

            <article className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_16px_45px_-32px_rgba(6,39,31,.35)]">
              <span className="grid size-11 place-items-center rounded-2xl bg-lime-50 text-lime-700">
                <Bot className="size-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold">AI agents</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Configure specialized agents to join, understand, and organize your conversations.
              </p>
              <button className="mt-6 h-10 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800" type="button">
                View agents
              </button>
            </article>
          </section>

          <section className="mt-5 rounded-3xl border border-dashed border-zinc-300 bg-white/70 px-6 py-14 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-zinc-100 text-zinc-500">
              <Video className="size-6" />
            </span>
            <h2 className="mt-4 text-lg font-bold">No meetings yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Your meeting history and AI-generated summaries will appear here.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};
