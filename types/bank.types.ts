export type BankType = "bank" | "ewallet";

export interface BankOption {
  code: string;
  name: string;
  type: BankType;
}
