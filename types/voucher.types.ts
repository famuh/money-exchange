export type VoucherType = "percent" | "fixed";

export interface Voucher {
  code: string;
  label: string;
  type: VoucherType;
  /** Percent (0-100) for `percent`, IDR amount for `fixed`. */
  value: number;
  maxDiscount?: number;
}
