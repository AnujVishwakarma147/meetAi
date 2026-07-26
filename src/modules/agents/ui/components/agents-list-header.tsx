"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import { NewAgentDialog } from "./new-agent-dialog";

interface AgentsListHeaderProps {
  openCreateAgent?: boolean;
}

export const AgentsListHeader = ({
  openCreateAgent = false,
}: AgentsListHeaderProps) => {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(openCreateAgent);

  const handleOpenChange = (open: boolean) => {
    setIsDialogOpen(open);

    if (!open && openCreateAgent) {
      router.replace("/agents", { scroll: false });
    }
  };

  return (
    <>
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Agents</h1>
        </div>
        <Button
          className="h-11 w-full cursor-pointer rounded-xl bg-emerald-600 px-5 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-700 focus-visible:ring-emerald-500/30 sm:w-auto"
          onClick={() => setIsDialogOpen(true)}
          type="button"
        >
          <Plus className="size-4" />
          New Agent
        </Button>
      </header>

      <NewAgentDialog
        onOpenChange={handleOpenChange}
        open={isDialogOpen}
      />
    </>
  );
};
