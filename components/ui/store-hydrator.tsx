"use client";

import { useEffect } from "react";
import { useLocaleStore } from "@/store/useLocaleStore";
import { useTransferStore } from "@/store/useTransferStore";

// localStorage baru bisa dibaca setelah mount; server tidak punya localStorage.
export function StoreHydrator() {
  const setHydrated = useTransferStore((s) => s.setHydrated);

  useEffect(() => {
    void useLocaleStore.persist.rehydrate();
    void useTransferStore.persist.rehydrate().then(() => setHydrated(true));
  }, [setHydrated]);

  return null;
}
