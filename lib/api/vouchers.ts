import type { Voucher } from "@/types/voucher.types";
import { apiFetch } from "./client";

export function getVouchers(): Promise<Voucher[]> {
  return apiFetch<Voucher[]>("/api/vouchers");
}
