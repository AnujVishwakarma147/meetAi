"use client";

import { useDeferredValue, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { Button } from "@/components/ui/button";
import { DEFAULT_LIMIT, DEFAULT_PAGE } from "@/constants";
import { useTRPC } from "@/trpc/client";

import { useAgentsFilters } from "../../hooks/use-agents-filters";
import { AgentPagination } from "../components/agent-pagination";
import { AgentsListHeader } from "../components/agents-list-header";
import { AgentsLoading } from "../components/agents-loading";
import { AgentsSearchFilter } from "../components/agents-search-filter";
import { columns } from "../components/columns";
import { DataTable } from "../components/data-table";

interface AgentsViewProps {
  openCreateAgent?: boolean;
}

export const AgentsView = ({ openCreateAgent = false }: AgentsViewProps) => {
  const trpc = useTRPC();
  const router = useRouter();
  const [filters, setFilters] = useAgentsFilters();
  const deferredSearch = useDeferredValue(
    filters.search.trim().toLocaleLowerCase(),
  );
  const { data, isLoading, isError, refetch } = useQuery(
    trpc.agents.getMany.queryOptions(),
  );
  const filteredAgents = useMemo(() => {
    if (!data || !deferredSearch) {
      return data ?? [];
    }

    return data.filter((agent) =>
      `${agent.name} ${agent.instructions}`
        .toLocaleLowerCase()
        .includes(deferredSearch),
    );
  }, [data, deferredSearch]);
  const totalPages = Math.max(
    DEFAULT_PAGE,
    Math.ceil(filteredAgents.length / DEFAULT_LIMIT),
  );
  const currentPage = Math.min(
    Math.max(filters.page, DEFAULT_PAGE),
    totalPages,
  );
  const pageStart = (currentPage - 1) * DEFAULT_LIMIT;
  const visibleAgents = filteredAgents.slice(
    pageStart,
    pageStart + DEFAULT_LIMIT,
  );

  if (isLoading) {
    return <AgentsLoading />;
  }

  if (isError) {
    return (
      <ErrorState
        description="Please refresh the page and try again."
        onRetry={() => void refetch()}
        title="Unable to load agents"
      />
    );
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[#f6f8f7] px-5 py-8 text-zinc-950 transition-colors dark:bg-[#0d0c12] dark:text-zinc-100 sm:px-8 lg:min-h-[calc(100dvh-4.5rem)] lg:px-10 lg:py-10">
      <div className="mx-auto max-w-6xl">
        <AgentsListHeader openCreateAgent={openCreateAgent} />

        {!!data?.length && (
          <AgentsSearchFilter
            resultCount={filteredAgents.length}
            totalCount={data.length}
          />
        )}

        {data?.length ? (
          filteredAgents.length ? (
            <>
              <section aria-label="Your agents" className="mt-5">
                <DataTable
                  columns={columns}
                  data={visibleAgents.map((agent) => ({
                    ...agent,
                    meetingCount: 0,
                  }))}
                  getRowLabel={(agent) => `Open ${agent.name}`}
                  onRowClick={(agent) =>
                    router.push(`/agents/${encodeURIComponent(agent.id)}`)
                  }
                  onRowHover={(agent) =>
                    router.prefetch(`/agents/${encodeURIComponent(agent.id)}`)
                  }
                />
              </section>

              <AgentPagination
                currentPage={currentPage}
                totalPages={totalPages}
              />
            </>
          ) : (
            <>
              <section aria-label="Agent search results" className="mt-5">
                <DataTable
                  columns={columns}
                  data={[]}
                  emptyMessage="No results."
                />
              </section>
              <EmptyState
                action={
                  <Button
                    className="mt-1 cursor-pointer rounded-xl"
                    onClick={() =>
                      void setFilters({
                        page: DEFAULT_PAGE,
                        search: null,
                      })
                    }
                    type="button"
                    variant="outline"
                  >
                    Clear search
                  </Button>
                }
                className="mt-2"
                description="Try another agent name or instruction keyword, or clear the current search to see every agent."
                imageAlt="No matching agents"
                title="No matching agents"
              />
            </>
          )
        ) : (
          <EmptyState
            className="mt-6"
            description="Create an agent to join your meetings. Each agent follows your instructions and can interact with participants during the call."
            imageAlt="An empty agent list"
            title="Create your first agent"
          />
        )}
      </div>
    </div>
  );
};
