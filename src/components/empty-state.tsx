import Image from "next/image";
import type { ReactNode } from "react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  action?: ReactNode;
  className?: string;
  description: string;
  imageAlt?: string;
  imageSrc?: string;
  title: string;
}

export const EmptyState = ({
  action,
  className,
  description,
  imageAlt = "",
  imageSrc = "/empty.svg",
  title,
}: EmptyStateProps) => {
  return (
    <Empty
      className={cn(
        "relative min-h-96 overflow-hidden border-0 px-5 py-14",
        className,
      )}
    >
      <div className="pointer-events-none absolute left-1/2 top-16 size-64 -translate-x-1/2 rounded-full bg-violet-300/10 blur-3xl dark:bg-violet-500/10" />
      <EmptyHeader className="relative max-w-lg gap-4">
        <EmptyMedia className="mb-3">
          <div className="relative">
            <div className="absolute inset-4 rounded-full bg-violet-200/30 blur-2xl dark:bg-violet-500/15" />
            <Image
              alt={imageAlt}
              className="relative h-auto w-44 drop-shadow-[0_22px_28px_rgba(49,46,129,.10)] dark:opacity-90"
              height={135}
              priority
              src={imageSrc}
              width={166}
            />
          </div>
        </EmptyMedia>
        <EmptyTitle className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          {title}
        </EmptyTitle>
        <EmptyDescription className="max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          {description}
        </EmptyDescription>
        {action}
      </EmptyHeader>
    </Empty>
  );
};
