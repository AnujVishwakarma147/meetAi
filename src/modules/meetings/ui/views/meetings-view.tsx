"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Bot,
  CalendarDays,
  ChevronRight,
  Clock3,
  Search,
  Video,
} from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { Input } from "@/components/ui/input";
import { useTRPC } from "@/trpc/client";

import { MeetingStatusBadge } from "../components/meeting-status-badge";
import { MeetingsListHeader } from "../components/meetings-list-header";
import { MeetingsLoading } from "../components/meetings-loading";

const formatDate = (value: Date | string) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

export const MeetingsView = () => {
  const trpc = useTRPC();
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search.trim().toLocaleLowerCase());
  const { data, isError, isLoading, refetch } = useQuery(
    trpc.meetings.getMany.queryOptions(),
  );
  const filteredMeetings = useMemo(() => {
    if (!data || !deferredSearch) {
      return data ?? [];
    }

    return data.filter((meeting) =>
      `${meeting.name} ${meeting.agentName} ${meeting.status}`
        .toLocaleLowerCase()
        .includes(deferredSearch),
    );
  }, [data, deferredSearch]);

  if (isLoading) {
    return <MeetingsLoading />;
  }

  if (isError) {
    return (
      <ErrorState
        description="Please refresh the page and try again."
        onRetry={() => void refetch()}
        title="Unable to load meetings"
      />
    );
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 transition-colors dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <MeetingsListHeader />

        {!!data?.length && (
          <div className="relative mt-7 w-full max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
            />
            <Input
              aria-label="Filter meetings"
              className="h-11 rounded-xl border-zinc-200 bg-white pl-10 shadow-sm dark:border-white/10 dark:bg-white/5"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Filter by meeting name"
              value={search}
            />
          </div>
        )}

        {data?.length ? (
          filteredMeetings.length ? (
            <section
              aria-label="Your meetings"
              className="mt-6 grid gap-4"
            >
              {filteredMeetings.map((meeting) => (
                <Link
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-[0_18px_55px_-40px_rgba(5,150,105,.45)] transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_24px_65px_-38px_rgba(5,150,105,.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white/10 dark:bg-white/5 dark:hover:border-emerald-400/25 sm:p-6"
                  href={`/meetings/${encodeURIComponent(meeting.id)}`}
                  key={meeting.id}
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-emerald-400 to-teal-600 opacity-0 transition group-hover:opacity-100" />
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-300/10">
                      <Video className="size-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="truncate text-lg font-bold">
                          {meeting.name}
                        </h2>
                        <MeetingStatusBadge status={meeting.status} />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="flex items-center gap-1.5">
                          <Bot className="size-3.5 text-emerald-600" />
                          {meeting.agentName}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <CalendarDays className="size-3.5" />
                          {formatDate(meeting.createdAt)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock3 className="size-3.5" />
                          {meeting.startedAt
                            ? formatDate(meeting.startedAt)
                            : "Not started"}
                        </span>
                      </div>
                    </div>

                    <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-emerald-700 transition group-hover:gap-2 dark:text-emerald-300">
                      View details
                      <ChevronRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </section>
          ) : (
            <EmptyState
              className="mt-6"
              description="Try a different meeting name, agent, or status."
              imageAlt="No matching meetings"
              title="No matching meetings"
            />
          )
        ) : (
          <EmptyState
            className="mt-6"
            description="Create your first meeting and assign an AI agent to capture notes, summaries, and action items."
            imageAlt="No meetings yet"
            title="Create your first meeting"
          />
        )}
      </div>
    </div>
  );
};
