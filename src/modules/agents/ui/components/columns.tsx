"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { CornerDownRight, Video } from "lucide-react";

import { GeneratedAvatar } from "@/components/generated-avatar";

export interface AgentTableRow {
  createdAt: string;
  id: string;
  instructions: string;
  meetingCount?: number;
  name: string;
  updatedAt: string;
  userId: string;
}

export const columns: ColumnDef<AgentTableRow>[] = [
  {
    accessorKey: "name",
    header: "Agent",
    cell: ({ row }) => {
      const agent = row.original;

      return (
        <div className="flex min-w-0 items-center gap-3 py-1">
          <GeneratedAvatar
            className="size-11 shrink-0 border-2 border-white bg-orange-50 shadow-sm dark:border-white/10 dark:bg-orange-400/10"
            seed={agent.name}
            variant="botttsNeutral"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold text-zinc-900 dark:text-zinc-100">
              {agent.name}
            </p>
            <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <CornerDownRight className="size-3.5 shrink-0 text-orange-400" />
              <span className="truncate">{agent.instructions}</span>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: "meetings",
    header: "Meetings",
    cell: ({ row }) => {
      const count = row.original.meetingCount ?? 0;

      return (
        <span className="ml-auto flex w-fit items-center justify-center gap-1.5 rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 dark:border-orange-400/20 dark:bg-orange-400/10 dark:text-orange-300 sm:absolute sm:left-1/2 sm:top-1/2 sm:z-10 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:px-3">
          <Video className="size-3.5" />
          <span>{count}</span>
          <span className="hidden sm:inline">
            {count === 1 ? "meeting" : "meetings"}
          </span>
        </span>
      );
    },
  },
];
