import type { BankType } from "./bank.types";

export type ServiceType = BankType;
export type DeliverySpeed = "instant" | "regular";
export type TransferStatus = "Completed" | "Processing" | "Failed";

export interface RecipientData {
  bankName: string;
  accountNumber: string;
  fullName: string;
  transferPurpose: string;
  email?: string;
  note?: string;
}

export interface AppliedVoucher {
  code: string;
  label: string;
  discount: number;
}

export interface TransferDraft {
  destinationCountry: string;
  destinationCountryName: string;
  targetCurrency: string;
  sendAmount: number;
  receiveAmount: number;
  exchangeRate: number;
  serviceType: ServiceType;
  deliverySpeed: DeliverySpeed;
  transferFee: number;
  discount: number;
  totalAmount: number;
  recipient: RecipientData | null;
  paymentBank: string;
  voucher: AppliedVoucher | null;
}
