export type VoucherType = "percent" | "fixed";

export interface Voucher {
  code: string;
  label: string;
  type: VoucherType;
  // Persentase (0-100) untuk `percent`, nominal IDR untuk `fixed`.
  value: number;
  maxDiscount?: number;
}
