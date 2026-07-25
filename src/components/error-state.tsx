import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  description: string;
  onRetry?: () => void;
  title: string;
}

export const ErrorState = ({
  description,
  onRetry,
  title,
}: ErrorStateProps) => {
  return (
    <div className="grid min-h-[calc(100dvh-4rem)] place-items-center bg-[#f6f8f7] px-5 py-12 dark:bg-[#0d0c12] lg:min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-400/10 dark:text-red-300">
          <AlertCircle aria-hidden="true" className="size-6" />
        </span>
        <h2 className="mt-4 text-lg font-bold text-zinc-950 dark:text-zinc-100">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          {description}
        </p>
        {onRetry && (
          <Button className="mt-5" onClick={onRetry} type="button">
            Try again
          </Button>
        )}
      </div>
    </div>
  );
};
