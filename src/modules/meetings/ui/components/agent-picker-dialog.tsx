"use client";

import { useState } from "react";
import { Command as CommandPrimitive } from "cmdk";
import { Search, X } from "lucide-react";

import { GeneratedAvatar } from "@/components/generated-avatar";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AgentPickerDialogProps {
  agents: Array<{
    id: string;
    name: string;
  }>;
  onCreateAgent: () => void;
  onOpenChange: (open: boolean) => void;
  onSelect: (agentId: string) => void;
  open: boolean;
}

export const AgentPickerDialog = ({
  agents,
  onCreateAgent,
  onOpenChange,
  onSelect,
  open,
}: AgentPickerDialogProps) => {
  const [search, setSearch] = useState("");

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSearch("");
    }
    onOpenChange(nextOpen);
  };

  const selectAgent = (agentId: string) => {
    onSelect(agentId);
    setSearch("");
    onOpenChange(false);
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogContent
        className="z-70 gap-0 overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl ring-1 ring-black/5 dark:bg-[#151817] dark:ring-white/10 sm:max-w-2xl"
        overlayClassName="z-[60] bg-black/45 supports-backdrop-filter:backdrop-blur-none"
        showCloseButton={false}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Select an agent</DialogTitle>
          <DialogDescription>
            Search your existing agents and choose one for this meeting.
          </DialogDescription>
        </DialogHeader>

        <Command
          className="relative rounded-none! bg-white p-0 dark:bg-[#151817] **:data-[slot=command-input-wrapper]:p-0 **:data-[slot=input-group]:h-16! **:data-[slot=input-group]:rounded-none! **:data-[slot=input-group]:border-0 **:data-[slot=input-group]:border-b **:data-[slot=input-group]:bg-transparent **:data-[slot=input-group]:px-4 **:data-[slot=input-group]:shadow-none!"
          shouldFilter
        >
          <div className="flex h-16 items-center gap-3 border-b border-zinc-100 px-4 dark:border-white/10">
            <Search
              aria-hidden="true"
              className="size-5 shrink-0 text-zinc-400"
            />
            <CommandPrimitive.Input
              autoFocus
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-zinc-400"
              onValueChange={setSearch}
              placeholder="Search agents..."
              value={search}
            />
            {search && (
              <Button
                aria-label="Clear agent search"
                className="size-8 shrink-0 rounded-full text-zinc-500"
                onClick={() => setSearch("")}
                size="icon"
                type="button"
                variant="ghost"
              >
                <X className="size-5" />
              </Button>
            )}
          </div>

          <CommandList className="max-h-72 p-0">
            <CommandEmpty className="px-5 py-5 text-left text-sm text-zinc-500">
              <span>Not found what you&apos;re looking for? </span>
              <button
                className="cursor-pointer font-medium text-emerald-600 hover:text-emerald-700 hover:underline dark:text-emerald-400"
                onClick={() => {
                  handleOpenChange(false);
                  onCreateAgent();
                }}
                type="button"
              >
                Create new agent
              </button>
            </CommandEmpty>
            {agents.map((agent) => (
              <CommandItem
                className="min-h-16 cursor-pointer rounded-none! px-4 py-3 text-base data-selected:bg-zinc-50 dark:data-selected:bg-white/5"
                key={agent.id}
                onSelect={() => selectAgent(agent.id)}
                value={`${agent.name} ${agent.id}`}
              >
                <GeneratedAvatar
                  className="size-8 shrink-0"
                  seed={agent.name}
                  variant="botttsNeutral"
                />
                <span className="truncate">{agent.name}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
};
