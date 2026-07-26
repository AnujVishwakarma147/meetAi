"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { NewMeetingDialog } from "./new-meeting-dialog";

export const MeetingsListHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold tracking-tight">My Meetings</h1>
        <Button
          className="h-12 w-full cursor-pointer rounded-xl bg-emerald-600 px-6 text-base font-medium text-white hover:bg-emerald-700 sm:w-auto"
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
