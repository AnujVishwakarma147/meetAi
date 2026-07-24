"use client";

import { type Dispatch, type SetStateAction } from "react";
import { useRouter } from "next/navigation";
import { Bot, Star, Video } from "lucide-react";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";

interface DashboardCommandProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

const destinations = [
  { href: "/", icon: Video, label: "Meetings", shortcut: "M" },
  { href: "/agents", icon: Bot, label: "Agents", shortcut: "A" },
  { href: "/upgrade", icon: Star, label: "Upgrade", shortcut: "U" },
];

export const DashboardCommand = ({
  open,
  setOpen,
}: DashboardCommandProps) => {
  const router = useRouter();

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <CommandDialog
      description="Search dashboard destinations"
      open={open}
      onOpenChange={setOpen}
      title="Search dashboard"
    >
      <Command>
        <CommandInput autoFocus placeholder="Find a meeting or agent..." />
        <CommandList className="p-1">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigate">
            {destinations.map(({ href, icon: Icon, label, shortcut }) => (
              <CommandItem
                className="min-h-11 cursor-pointer px-3"
                key={href}
                onSelect={() => navigate(href)}
                value={label}
              >
                <Icon className="size-4 text-emerald-700" />
                <span>{label}</span>
                <CommandShortcut>{shortcut}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
};
