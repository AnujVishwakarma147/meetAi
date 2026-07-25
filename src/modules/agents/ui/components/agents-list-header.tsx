"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { NewAgentDialog } from "./new-agent-dialog";

export const AgentsListHeader = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Workspace</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">AI agents</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
            Create specialized assistants with instructions tailored to your
            meetings.
          </p>
        </div>
        <Button
          className="h-11 w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-indigo-700 hover:to-violet-700 sm:w-auto"
          onClick={() => setIsDialogOpen(true)}
          type="button"
        >
          <Plus className="size-4" />
          Create agent
        </Button>
      </header>

      <NewAgentDialog
        onOpenChange={setIsDialogOpen}
        open={isDialogOpen}
      />
    </>
  );
};
