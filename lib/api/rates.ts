import type { ExchangeRate } from "@/types/fxrate.type";
import { apiFetch } from "./client";

export function getExchangeRate(currency: string): Promise<ExchangeRate> {
  const query = new URLSearchParams({ currency });
  return apiFetch<ExchangeRate>(`/api/rates?${query.toString()}`);
}
