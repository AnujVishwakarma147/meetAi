"use client";

import { CircleCheck } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

import { useMeetingsFilters } from "../../hooks/use-meeting-filters";
import { meetingStatusSchema } from "../../schemas";

const statusLabels = {
  active: "Active",
  cancelled: "Cancelled",
  completed: "Completed",
  processing: "Processing",
  upcoming: "Upcoming",
} as const;

export const StatusFilter = () => {
  const [filters, setFilters] = useMeetingsFilters();

  return (
    <Select
      onValueChange={(value) => {
        if (value) {
          void setFilters({
            page: 1,
            status:
              value === "all"
                ? null
                : (value as (typeof meetingStatusSchema.options)[number]),
          });
        }
      }}
      value={filters.status ?? "all"}
    >
      <SelectTrigger
        aria-label="Filter meetings by status"
        className="h-12 w-full rounded-xl border-zinc-200 bg-white px-3.5 text-base shadow-sm hover:bg-zinc-50 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 sm:w-47.5"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <CircleCheck
            aria-hidden="true"
            className="size-5 shrink-0 text-zinc-600 dark:text-zinc-300"
          />
          <span className="truncate">
            {filters.status ? statusLabels[filters.status] : "All statuses"}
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
          className="min-h-10 cursor-pointer rounded-lg px-3 text-sm data-highlighted:bg-zinc-100 data-selected:bg-emerald-50 data-selected:text-emerald-800 dark:data-highlighted:bg-white/10 dark:data-selected:bg-emerald-400/15 dark:data-selected:text-emerald-300"
          value="all"
        >
          All statuses
        </SelectItem>
        {meetingStatusSchema.options.map((status) => (
          <SelectItem
            className="min-h-10 cursor-pointer rounded-lg px-3 text-sm data-highlighted:bg-zinc-100 data-selected:bg-emerald-50 data-selected:text-emerald-800 dark:data-highlighted:bg-white/10 dark:data-selected:bg-emerald-400/15 dark:data-selected:text-emerald-300"
            key={status}
            value={status}
          >
            {statusLabels[status]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
