import type {
  CompletedTransfer,
  CreateTransferInput,
  RateTransferInput,
} from "@/types/transaction.types";
import { apiFetch } from "./client";

export function getTransactions(): Promise<CompletedTransfer[]> {
  return apiFetch<CompletedTransfer[]>("/api/transactions");
}

export function createTransaction(
  input: CreateTransferInput
): Promise<CompletedTransfer> {
  return apiFetch<CompletedTransfer>("/api/transactions", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function rateTransaction(
  input: RateTransferInput
): Promise<CompletedTransfer> {
  return apiFetch<CompletedTransfer>(`/api/transactions/${input.id}`, {
    method: "PATCH",
    body: JSON.stringify({ rating: input.rating }),
  });
}
