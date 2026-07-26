"use client";

import { useSyncExternalStore } from "react";
import {
  Bot,
  CalendarDays,
  Check,
  Copy,
  HelpCircle,
  Mail,
  Monitor,
  Moon,
  Settings,
  Sun,
  UserRound,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { GeneratedAvatar } from "@/components/generated-avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export type AccountPanel =
  | "help"
  | "personalization"
  | "profile"
  | "settings";

interface AccountPanelDialogProps {
  onNavigate: (href: string) => void;
  onOpenChange: (open: boolean) => void;
  onPanelChange: (panel: AccountPanel) => void;
  open: boolean;
  panel: AccountPanel | null;
  userEmail: string;
  userImage?: string | null;
  userName: string;
}

const panelCopy: Record<
  AccountPanel,
  { description: string; title: string }
> = {
  help: {
    description: "Quick answers and useful workspace shortcuts.",
    title: "Help and support",
  },
  personalization: {
    description: "Choose how Meet.AI looks on this device.",
    title: "Personalization",
  },
  profile: {
    description: "Your signed-in Meet.AI account information.",
    title: "Profile",
  },
  settings: {
    description: "Manage your workspace from one place.",
    title: "Settings",
  },
};

export const AccountPanelDialog = ({
  onNavigate,
  onOpenChange,
  onPanelChange,
  open,
  panel,
  userEmail,
  userImage,
  userName,
}: AccountPanelDialogProps) => {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const { theme, setTheme } = useTheme();
  const activePanel = panel ?? "profile";
  const copy = panelCopy[activePanel];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(userEmail);
      toast.success("Email copied to clipboard.");
    } catch {
      toast.error("Unable to copy email.");
    }
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent
        className="overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-2xl ring-1 ring-black/10 dark:bg-[#202123] dark:text-white dark:ring-white/10 sm:max-w-lg"
        overlayClassName="bg-black/40"
      >
        <DialogHeader className="border-b border-zinc-100 px-6 pb-5 pt-6 text-left dark:border-white/10">
          <DialogTitle className="flex items-center gap-2 text-xl font-semibold">
            {activePanel === "profile" && <UserRound className="size-5" />}
            {activePanel === "personalization" && <Sun className="size-5" />}
            {activePanel === "settings" && <Settings className="size-5" />}
            {activePanel === "help" && <HelpCircle className="size-5" />}
            {copy.title}
          </DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>

        <div className="p-6">
          {activePanel === "profile" && (
            <div className="space-y-5">
              <div className="flex items-center gap-4 rounded-2xl bg-zinc-50 p-4 dark:bg-white/5">
                {userImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt={userName}
                    className="size-14 rounded-full object-cover"
                    src={userImage}
                  />
                ) : (
                  <GeneratedAvatar
                    className="size-14 border-0"
                    seed={userName}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-semibold">{userName}</p>
                  <p className="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">
                    {userEmail}
                  </p>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                  Free
                </span>
              </div>

              <Button
                className="h-11 w-full cursor-pointer rounded-xl"
                onClick={() => void copyEmail()}
                type="button"
                variant="outline"
              >
                <Copy className="size-4" />
                Copy email address
              </Button>
            </div>
          )}

          {activePanel === "personalization" && (
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Monitor, label: "System", value: "system" },
                { icon: Sun, label: "Light", value: "light" },
                { icon: Moon, label: "Dark", value: "dark" },
              ].map(({ icon: Icon, label, value }) => {
                const isSelected = mounted && theme === value;

                return (
                  <button
                    aria-pressed={isSelected}
                    className={`relative flex min-h-28 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border p-4 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300"
                        : "border-zinc-200 hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
                    }`}
                    disabled={!mounted}
                    key={value}
                    onClick={() => setTheme(value)}
                    type="button"
                  >
                    <Icon className="size-6" />
                    <span className="font-medium">{label}</span>
                    {isSelected && (
                      <Check className="absolute right-3 top-3 size-4" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {activePanel === "settings" && (
            <div className="space-y-3">
              <button
                className="flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-zinc-200 p-4 text-left transition hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
                onClick={() => onNavigate("/meetings")}
                type="button"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <CalendarDays className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">Meeting workspace</span>
                  <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                    Search, filter, and manage meetings
                  </span>
                </span>
              </button>
              <button
                className="flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-zinc-200 p-4 text-left transition hover:bg-zinc-50 dark:border-white/10 dark:hover:bg-white/5"
                onClick={() => onNavigate("/agents")}
                type="button"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                  <Bot className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">AI agents</span>
                  <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                    Create and configure meeting agents
                  </span>
                </span>
              </button>
              <Button
                className="h-11 w-full cursor-pointer rounded-xl"
                onClick={() => onPanelChange("personalization")}
                type="button"
                variant="outline"
              >
                Open appearance settings
              </Button>
            </div>
          )}

          {activePanel === "help" && (
            <div className="space-y-5">
              <div className="space-y-3">
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-white/5">
                  <p className="font-semibold">How do I create a meeting?</p>
                  <p className="mt-1.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    Open Meetings, choose New Meeting, then select an existing
                    AI agent.
                  </p>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-white/5">
                  <p className="font-semibold">How do filters work?</p>
                  <p className="mt-1.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                    Search, status, and agent filters work together and are
                    saved in the page URL.
                  </p>
                </div>
              </div>

              <a
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-semibold text-white transition hover:bg-emerald-700"
                href={`mailto:support@meet.ai?subject=${encodeURIComponent(
                  `Help request from ${userName}`,
                )}`}
              >
                <Mail className="size-4" />
                Email support
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
