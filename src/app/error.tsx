"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/error-state";

interface RootErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RootError({ error, reset }: RootErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      description="An unexpected error occurred. Your data is safe; try loading this screen again."
      onRetry={reset}
      title="Something went wrong"
    />
  );
}
