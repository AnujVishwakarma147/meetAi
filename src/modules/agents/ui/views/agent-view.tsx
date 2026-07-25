"use client";

import { useQuery } from "@tanstack/react-query";
import { Bot, Sparkles } from "lucide-react";

import { ErrorState } from "@/components/error-state";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { LoadingState } from "@/components/loading-state";
import { useTRPC } from "@/trpc/client";

import { AgentsListHeader } from "../components/agents-list-header";

export const AgentsView = () => {
  const trpc = useTRPC();
  const { data, isLoading, isError } = useQuery(
    trpc.agents.getMany.queryOptions(),
  );

  if (isLoading) {
    return (
      <LoadingState
        title="Loading Agents"
        description="This may take a few seconds"
      />
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Unable to load agents"
        description="Please refresh the page and try again."
      />
    );
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 transition-colors dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
      <div className="mx-auto max-w-6xl">
        <AgentsListHeader />

        {data?.length ? (
          <section
            aria-label="Your agents"
            className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {data.map((agent) => (
              <article
                className="group rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-[0_16px_45px_-32px_rgba(6,39,31,.35)] transition hover:-translate-y-0.5 hover:border-violet-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-400/40"
                key={agent.id}
              >
                <div className="flex items-start gap-4">
                  <GeneratedAvatar
                    className="size-12 shrink-0 bg-emerald-50"
                    seed={agent.name}
                    variant="botttsNeutral"
                  />
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold">{agent.name}</h2>
                    <p className="mt-1 text-xs font-medium text-emerald-700">
                      AI meeting assistant
                    </p>
                  </div>
                </div>
                <p className="mt-5 line-clamp-3 min-h-18 text-sm leading-6 text-zinc-500">
                  {agent.instructions}
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-zinc-100 pt-4 text-xs text-zinc-400">
                  <Sparkles className="size-3.5 text-emerald-600" />
                  Updated {new Date(agent.updatedAt).toLocaleDateString()}
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="mt-8 rounded-3xl border border-dashed border-zinc-300 bg-white/70 px-6 py-16 text-center dark:border-white/15 dark:bg-white/3">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Bot className="size-6" />
            </span>
            <h2 className="mt-4 text-lg font-bold">No agents yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Create your first AI agent and give it instructions for your
              meetings.
            </p>
          </section>
        )}
      </div>
    </div>
  );
};
