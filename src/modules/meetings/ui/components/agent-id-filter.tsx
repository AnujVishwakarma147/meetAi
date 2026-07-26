"use client";

import { useQuery } from "@tanstack/react-query";
import { Bot } from "lucide-react";

import { GeneratedAvatar } from "@/components/generated-avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useTRPC } from "@/trpc/client";

import { useMeetingsFilters } from "../../hooks/use-meeting-filters";

export const AgentIdFilter = () => {
  const trpc = useTRPC();
  const [filters, setFilters] = useMeetingsFilters();
  const { data: agents = [] } = useQuery(trpc.agents.getMany.queryOptions());
  const selectedAgent = agents.find((agent) => agent.id === filters.agentId);

  return (
    <Select
      onValueChange={(value) => {
        if (value) {
          void setFilters({
            agentId: value === "all" ? null : value,
            page: 1,
          });
        }
      }}
      value={filters.agentId || "all"}
    >
      <SelectTrigger
        aria-label="Filter meetings by agent"
        className="h-12 w-full rounded-xl border-zinc-200 bg-white px-3.5 text-base shadow-sm hover:bg-zinc-50 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 sm:w-51"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {selectedAgent ? (
            <GeneratedAvatar
              className="size-6 shrink-0 border-0"
              seed={selectedAgent.name}
              variant="botttsNeutral"
            />
          ) : (
            <Bot
              aria-hidden="true"
              className="size-5 shrink-0 text-zinc-500"
            />
          )}
          <span className="truncate">
            {selectedAgent?.name ?? "All agents"}
          </span>
        </span>
      </SelectTrigger>
      <SelectContent
        align="start"
        alignItemWithTrigger={false}
        className="rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-black/10 dark:bg-[#18181d] dark:ring-white/15"
        sideOffset={6}
      >
        <SelectItem
          className="min-h-11 cursor-pointer rounded-lg px-3 text-sm data-highlighted:bg-zinc-100 data-selected:bg-emerald-50 data-selected:text-emerald-800 dark:data-highlighted:bg-white/10 dark:data-selected:bg-emerald-400/15 dark:data-selected:text-emerald-300"
          value="all"
        >
          <Bot className="size-5 text-zinc-500" />
          All agents
        </SelectItem>
        {agents.map((agent) => (
          <SelectItem
            className="min-h-11 cursor-pointer rounded-lg px-3 text-sm data-highlighted:bg-zinc-100 data-selected:bg-emerald-50 data-selected:text-emerald-800 dark:data-highlighted:bg-white/10 dark:data-selected:bg-emerald-400/15 dark:data-selected:text-emerald-300"
            key={agent.id}
            value={agent.id}
          >
            <GeneratedAvatar
              className="size-6 shrink-0 border-0"
              seed={agent.name}
              variant="botttsNeutral"
            />
            {agent.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
