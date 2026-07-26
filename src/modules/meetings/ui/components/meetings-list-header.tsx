"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { NewMeetingDialog } from "./new-meeting-dialog";

export const MeetingsListHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            Workspace
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            My Meetings
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Plan conversations and review AI-generated meeting insights.
          </p>
        </div>
        <Button
          className="h-11 w-full cursor-pointer rounded-xl bg-emerald-600 px-5 font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-700 sm:w-auto"
          onClick={() => setIsOpen(true)}
          type="button"
        >
          <Plus className="size-4" />
          New Meeting
        </Button>
      </header>

      <NewMeetingDialog onOpenChange={setIsOpen} open={isOpen} />
    </>
  );
};
