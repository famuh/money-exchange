"use client";

import { useEffect } from "react";
import { useTransferStore } from "@/store/useTransferStore";

/** Marks the persisted Zustand store as ready before guarded pages render. */
export function StoreHydrator() {
  const setHydrated = useTransferStore((s) => s.setHydrated);

  useEffect(() => {
    void useTransferStore.persist.rehydrate().then(() => setHydrated(true));
  }, [setHydrated]);

  return null;
}
