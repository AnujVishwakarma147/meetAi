"use client";

import { useCallback, useState } from "react";

export const useConfirm = () => {
  const [resolver, setResolver] = useState<
    ((confirmed: boolean) => void) | null
  >(null);

  const confirm = useCallback(
    () =>
      new Promise<boolean>((resolve) => {
        setResolver(() => resolve);
      }),
    [],
  );

  const cancel = useCallback(
    () => {
      resolver?.(false);
      setResolver(null);
    },
    [resolver],
  );

  const proceed = useCallback(
    () => {
      resolver?.(true);
      setResolver(null);
    },
    [resolver],
  );

  return {
    cancel,
    confirm,
    isOpen: Boolean(resolver),
    proceed,
  };
};
