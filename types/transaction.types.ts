import type {
  DeliverySpeed,
  RecipientData,
  TransferDraft,
  TransferStatus,
} from "./transfer.types";

export interface CreateTransferInput {
  draft: TransferDraft;
  status: TransferStatus;
}

export interface CompletedTransfer {
  id: string;
  date: string;
  status: TransferStatus;
  sendAmount: number;
  receiveAmount: number;
  targetCurrency: string;
  destinationCountryName: string;
  exchangeRate: number;
  fee: number;
  discount: number;
  totalPaid: number;
  serviceType: "bank" | "ewallet";
  deliverySpeed: DeliverySpeed;
  senderBank: string;
  recipient: RecipientData;
  rating?: number;
}

export interface RateTransferInput {
  id: string;
  rating: number;
}
