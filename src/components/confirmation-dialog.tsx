"use client";

import { type ReactNode } from "react";
import { X } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ConfirmationDialogProps {
  cancelLabel?: string;
  confirmLabel?: string;
  description: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
  open: boolean;
  title: string;
}

export const ConfirmationDialog = ({
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  description,
  onCancel,
  onConfirm,
  open,
  title,
}: ConfirmationDialogProps) => {
  return (
    <AlertDialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onCancel();
        }
      }}
      open={open}
    >
      <AlertDialogContent className="max-w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-2xl bg-white p-0 shadow-2xl sm:max-w-xl dark:bg-[#151817]">
        <AlertDialogHeader className="relative block px-7 pb-5 pt-7 text-left sm:block">
          <AlertDialogTitle className="pr-10 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-2 text-base leading-6 text-zinc-500 dark:text-zinc-400">
            {description}
          </AlertDialogDescription>
          <AlertDialogCancel
            aria-label="Close confirmation"
            className="absolute right-4 top-4 size-9 cursor-pointer rounded-full border-0 p-0 text-zinc-500 shadow-none hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
            onClick={onCancel}
            size="icon"
            variant="ghost"
          >
            <X className="size-5" />
          </AlertDialogCancel>
        </AlertDialogHeader>
        <AlertDialogFooter className="mx-0 mb-0 flex-row justify-end gap-3 rounded-none border-t border-zinc-100 bg-zinc-50/70 px-7 py-5 dark:border-white/10 dark:bg-white/3">
          <AlertDialogCancel
            className="h-11 cursor-pointer rounded-xl bg-white px-5 text-sm font-semibold shadow-sm dark:bg-white/5"
            onClick={onCancel}
          >
            {cancelLabel}
          </AlertDialogCancel>
          <AlertDialogAction
            className="h-11 cursor-pointer rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700"
            onClick={onConfirm}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
