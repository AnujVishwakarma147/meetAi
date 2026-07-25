"use client";

import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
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

  if (totalPages <= DEFAULT_PAGE) {
    return null;
  }

  return (
    <Pagination className="mt-6">
      <PaginationContent className="gap-2">
        <PaginationItem>
          <Button
            disabled={currentPage === DEFAULT_PAGE}
            onClick={() => void setFilters({ page: currentPage - 1 })}
            type="button"
            variant="outline"
          >
            Previous
          </Button>
        </PaginationItem>
        <PaginationItem>
          <span className="px-2 text-sm text-zinc-500 dark:text-zinc-400">
            Page {currentPage} of {totalPages}
          </span>
        </PaginationItem>
        <PaginationItem>
          <Button
            disabled={currentPage === totalPages}
            onClick={() => void setFilters({ page: currentPage + 1 })}
            type="button"
            variant="outline"
          >
            Next
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
