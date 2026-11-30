"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTransferStore } from "@/store/useTransferStore";

export type TransferStep = "recipient" | "review" | "success";

export function useTransferGuard(step: TransferStep): boolean {
  const router = useRouter();
  const hasHydrated = useTransferStore((s) => s.hasHydrated);
  const sendAmount = useTransferStore((s) => s.draft.sendAmount);
  const recipient = useTransferStore((s) => s.draft.recipient);
  const lastCompleted = useTransferStore((s) => s.lastCompleted);

  useEffect(() => {
    if (!hasHydrated) return;

    if (step === "recipient" && sendAmount <= 0) {
      router.replace("/");
      return;
    }

    if (step === "review" && (sendAmount <= 0 || !recipient)) {
      router.replace(sendAmount <= 0 ? "/" : "/recipient");
      return;
    }

    if (step === "success" && !lastCompleted) {
      router.replace("/");
    }
  }, [hasHydrated, step, sendAmount, recipient, lastCompleted, router]);

  return hasHydrated;
}
