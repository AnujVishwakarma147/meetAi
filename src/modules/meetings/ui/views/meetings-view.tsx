"use client";

import { useDeferredValue, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Clock3, CornerDownRight, Search } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { Input } from "@/components/ui/input";
import { DEFAULT_PAGE } from "@/constants";
import { useTRPC } from "@/trpc/client";

import { useMeetingsFilters } from "../../hooks/use-meeting-filters";
import { AgentIdFilter } from "../components/agent-id-filter";
import { MeetingStatusBadge } from "../components/meeting-status-badge";
import { MeetingsListHeader } from "../components/meetings-list-header";
import { MeetingsLoading } from "../components/meetings-loading";
import { StatusFilter } from "../components/status-filter";

const formatDuration = (
  startedAt: Date | string | null,
  endedAt: Date | string | null,
) => {
  if (!startedAt || !endedAt) {
    return "No Duration";
  }

  const totalMinutes = Math.max(
    1,
    Math.round(
      (new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 60_000,
    ),
  );
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
};

export const MeetingsView = () => {
  const trpc = useTRPC();
  const [filters, setFilters] = useMeetingsFilters();
  const deferredSearch = useDeferredValue(
    filters.search.trim().toLocaleLowerCase(),
  );
  const { data, isError, isLoading, refetch } = useQuery(
    trpc.meetings.getMany.queryOptions(),
  );
  const filteredMeetings = useMemo(() => {
    if (!data) {
      return [];
    }

    return data.filter((meeting) => {
      const matchesSearch =
        !deferredSearch ||
        `${meeting.name} ${meeting.agentName}`
          .toLocaleLowerCase()
          .includes(deferredSearch);
      const matchesStatus =
        !filters.status || meeting.status === filters.status;
      const matchesAgent =
        !filters.agentId || meeting.agentId === filters.agentId;

      return matchesSearch && matchesStatus && matchesAgent;
    });
  }, [data, deferredSearch, filters.agentId, filters.status]);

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
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f7f7f7] py-8 text-zinc-950 dark:bg-[#0d0c12] dark:text-zinc-100 lg:min-h-[calc(100dvh-4.5rem)]">
      <div className="w-full">
        <div className="px-5 sm:px-8 lg:px-10">
          <MeetingsListHeader />

          <div
            aria-label="Meeting filters"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <div className="relative w-full sm:w-66">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-5 -translate-y-1/2 text-zinc-400"
              />
              <Input
                aria-label="Search meetings and agents"
                className="h-12 rounded-xl border-zinc-200 bg-white pl-11 text-base shadow-sm placeholder:text-zinc-400 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5"
                onChange={(event) => {
                  void setFilters({
                    page: DEFAULT_PAGE,
                    search: event.target.value,
                  });
                }}
                placeholder="Search meetings..."
                type="search"
                value={filters.search}
              />
            </div>

            <StatusFilter />
            <AgentIdFilter />
          </div>
        </div>

        {data?.length ? (
          filteredMeetings.length ? (
            <section
              aria-label="Your meetings"
              className="mx-5 mt-7 overflow-hidden rounded-xl border border-zinc-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-white/5 sm:mx-8 lg:mx-10"
            >
              <div className="divide-y divide-zinc-200/80 dark:divide-white/10">
                {filteredMeetings.map((meeting) => (
                  <Link
                    className="grid min-h-24 items-center gap-4 px-5 py-5 transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 dark:hover:bg-white/5 md:grid-cols-[minmax(0,1.4fr)_minmax(150px,1fr)_minmax(170px,1fr)]"
                    href={`/meetings/${encodeURIComponent(meeting.id)}`}
                    key={meeting.id}
                  >
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold">
                        {meeting.name}
                      </h2>
                      <div className="mt-1 flex min-w-0 items-center gap-1 text-base text-zinc-500 dark:text-zinc-400">
                        <CornerDownRight
                          aria-hidden="true"
                          className="size-4 shrink-0"
                        />
                        <span className="truncate">{meeting.agentName}</span>
                        <GeneratedAvatar
                          className="ml-1 size-6 shrink-0 border-0"
                          seed={meeting.agentName}
                          variant="botttsNeutral"
                        />
                      </div>
                    </div>

                    <div className="md:justify-self-start">
                      <MeetingStatusBadge
                        className="h-7 px-3 text-sm font-medium"
                        status={meeting.status}
                      />
                    </div>

                    <div className="md:justify-self-start">
                      <span className="inline-flex h-7 items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-900 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100">
                        <Clock3
                          aria-hidden="true"
                          className="size-4 text-blue-600"
                        />
                        {formatDuration(meeting.startedAt, meeting.endedAt)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : (
            <EmptyState
              className="mx-5 mt-7 sm:mx-8 lg:mx-10"
              description="Try changing the meeting name, status, or agent filter."
              imageAlt="No matching meetings"
              title="No matching meetings"
            />
          )
        ) : (
          <EmptyState
            className="mx-5 mt-8 sm:mx-8 lg:mx-10"
            description="Create your first meeting and assign an AI agent to capture notes, summaries, and action items."
            imageAlt="No meetings yet"
            title="Create your first meeting"
          />
        )}
      </div>
    </div>
  );
};
