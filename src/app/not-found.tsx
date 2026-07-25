import Link from "next/link";
import { MapPinOff } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f6f8f7] px-5 py-12 text-zinc-950 dark:bg-[#0d0c12] dark:text-zinc-100">
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-orange-50 text-orange-600 dark:bg-orange-400/10 dark:text-orange-300">
          <MapPinOff aria-hidden="true" className="size-6" />
        </span>
        <p className="mt-5 text-sm font-semibold text-orange-600">404</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          The page may have moved, or the link may be incorrect.
        </p>
        <Button className="mt-6" nativeButton={false} render={<Link href="/" />}>
          Return to dashboard
        </Button>
      </div>
    </main>
  );
}
