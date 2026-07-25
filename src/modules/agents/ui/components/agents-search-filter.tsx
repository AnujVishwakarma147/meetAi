"use client";

import { Search, XCircle } from "lucide-react";

import { DEFAULT_PAGE } from "@/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useAgentsFilters } from "../../hooks/use-agents-filters";

interface AgentsSearchFilterProps {
  resultCount: number;
  totalCount: number;
}

export const AgentsSearchFilter = ({
  resultCount,
  totalCount,
}: AgentsSearchFilterProps) => {
  const [filters, setFilters] = useAgentsFilters();
  const hasSearch = filters.search.trim().length > 0;

  const clearSearch = () => {
    void setFilters({ page: DEFAULT_PAGE, search: null });
  };

  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative w-full sm:max-w-sm">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
        />
        <Input
          aria-label="Search agents by name or instructions"
          className="h-11 rounded-xl border-zinc-200 bg-white pl-10 pr-10 shadow-sm placeholder:text-zinc-400 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5"
          onChange={(event) => {
            void setFilters({
              page: DEFAULT_PAGE,
              search: event.target.value,
            });
          }}
          placeholder="Search agents..."
          type="search"
          value={filters.search}
        />
        {hasSearch && (
          <button
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:hover:bg-white/10 dark:hover:text-zinc-200"
            onClick={clearSearch}
            type="button"
          >
            <XCircle aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      {hasSearch && (
        <Button
          className="h-11 w-fit cursor-pointer rounded-xl px-4"
          onClick={clearSearch}
          type="button"
          variant="outline"
        >
          <XCircle aria-hidden="true" className="size-4" />
          Clear
        </Button>
      )}

      <p
        aria-live="polite"
        className="text-sm text-zinc-500 sm:ml-auto dark:text-zinc-400"
      >
        {hasSearch
          ? `${resultCount} of ${totalCount} agents`
          : `${totalCount} ${totalCount === 1 ? "agent" : "agents"}`}
      </p>
    </div>
  );
};
