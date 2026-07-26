"use client";

import { Button } from "@/components/ui/button";
import { DEFAULT_PAGE } from "@/constants";

import { useAgentsFilters } from "../../hooks/use-agents-filters";

interface AgentPaginationProps {
  currentPage: number;
  totalPages: number;
}

export const AgentPagination = ({
  currentPage,
  totalPages,
}: AgentPaginationProps) => {
  const [, setFilters] = useAgentsFilters();

  // Sirf ek page hone par pagination hide rahegi
  if (totalPages <= DEFAULT_PAGE) {
    return null;
  }

  const isFirstPage = currentPage <= DEFAULT_PAGE;
  const isLastPage = currentPage >= totalPages;

  const handlePrevious = () => {
    if (isFirstPage) return;

    void setFilters({
      page: currentPage - 1,
    });
  };

  const handleNext = () => {
    if (isLastPage) return;

    void setFilters({
      page: currentPage + 1,
    });
  };

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Left side page information */}
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Page {currentPage} of {totalPages}
      </p>

      {/* Right side navigation buttons */}
      <div className="flex items-center gap-3 sm:ml-auto">
        <Button
          type="button"
          variant="outline"
          disabled={isFirstPage}
          onClick={handlePrevious}
          className="rounded-lg bg-white px-5 shadow-sm dark:bg-zinc-900"
        >
          Previous
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={isLastPage}
          onClick={handleNext}
          className="rounded-lg bg-white px-5 shadow-sm dark:bg-zinc-900"
        >
          Next
        </Button>
      </div>
    </div>
  );
};