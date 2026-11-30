import type { BankOption } from "@/types/bank.types";
import { apiFetch } from "./client";

export function getBanks(type?: BankOption["type"]): Promise<BankOption[]> {
  const query = new URLSearchParams();
  if (type) query.set("type", type);
  const suffix = query.toString();
  return apiFetch<BankOption[]>(`/api/banks${suffix ? `?${suffix}` : ""}`);
}

export function getPaymentBanks(): Promise<BankOption[]> {
  return apiFetch<BankOption[]>("/api/payment-banks");
}

export function getTransferPurposes(): Promise<string[]> {
  return apiFetch<string[]>("/api/transfer-purposes");
}
