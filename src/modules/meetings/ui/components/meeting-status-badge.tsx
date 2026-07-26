import {
  CheckCircle2,
  CircleDot,
  Clock3,
  LoaderCircle,
  XCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type { MeetingStatus } from "../../types";

const statusConfig = {
  active: {
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
    icon: CircleDot,
    label: "Active",
  },
  cancelled: {
    className:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300",
    icon: XCircle,
    label: "Cancelled",
  },
  completed: {
    className:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300",
    icon: CheckCircle2,
    label: "Completed",
  },
  processing: {
    className:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
    icon: LoaderCircle,
    label: "Processing",
  },
  upcoming: {
    className:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300",
    icon: Clock3,
    label: "Upcoming",
  },
} satisfies Record<
  MeetingStatus,
  {
    className: string;
    icon: typeof Clock3;
    label: string;
  }
>;

interface MeetingStatusBadgeProps {
  className?: string;
  status: MeetingStatus;
}

export const MeetingStatusBadge = ({
  className,
  status,
}: MeetingStatusBadgeProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold",
        config.className,
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn("size-3.5", status === "processing" && "animate-spin")}
      />
      {config.label}
    </span>
  );
};
