import type { DeliverySpeed, ServiceType } from "@/types/transfer.types";
import type { Voucher } from "@/types/voucher.types";

export function calculateFee(
  service: ServiceType,
  speed: DeliverySpeed
): number {
  const base = service === "bank" ? 45_000 : 30_000;
  const speedAddon = speed === "instant" ? 20_000 : 0;
  return base + speedAddon;
}

export function calculateDiscount(
  voucher: Voucher | null,
  sendAmount: number
): number {
  if (!voucher || sendAmount <= 0) return 0;

  const raw =
    voucher.type === "percent"
      ? (sendAmount * voucher.value) / 100
      : voucher.value;

  const capped =
    voucher.maxDiscount === undefined
      ? raw
      : Math.min(raw, voucher.maxDiscount);

  return Math.min(Math.round(capped), sendAmount);
}

export function calculateTotal(
  sendAmount: number,
  fee: number,
  discount: number
): number {
  return Math.max(0, sendAmount + fee - discount);
}
