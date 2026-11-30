import type { BankOption } from "@/types/bank.types";
import type {
  CompletedTransfer,
  CreateTransferInput,
  RateTransferInput,
} from "@/types/transaction.types";
import type { Voucher } from "@/types/voucher.types";

const banks: BankOption[] = [
  { code: "bca", name: "BCA", type: "bank" },
  { code: "mandiri", name: "Mandiri", type: "bank" },
  { code: "bni", name: "BNI", type: "bank" },
  { code: "bri", name: "BRI", type: "bank" },
  { code: "cimb", name: "CIMB Niaga", type: "bank" },
  { code: "permata", name: "Permata", type: "bank" },
  { code: "gopay", name: "GoPay", type: "ewallet" },
  { code: "ovo", name: "OVO", type: "ewallet" },
  { code: "dana", name: "DANA", type: "ewallet" },
  { code: "shopeepay", name: "ShopeePay", type: "ewallet" },
];

const paymentBanks: BankOption[] = banks.filter((bank) => bank.type === "bank");

const transferPurposes = [
  "Others",
  "Investment",
  "Wealth Transfer",
  "Investment",
  "Purchase",
];

const vouchers: Voucher[] = [
  {
    code: "F4DH1L",
    label: "41% off (max IDR 50.000)",
    type: "percent",
    value: 41,
    maxDiscount: 50_000,
  },
];

const transactions: CompletedTransfer[] = [];

export function listBanks(type?: string): BankOption[] {
  if (type === "bank" || type === "ewallet") {
    return banks.filter((bank) => bank.type === type);
  }
  return banks;
}

export function listPaymentBanks(): BankOption[] {
  return paymentBanks;
}

export function listTransferPurposes(): string[] {
  return transferPurposes;
}

export function listVouchers(): Voucher[] {
  return vouchers;
}

export function listTransactions(): CompletedTransfer[] {
  return [...transactions];
}

export function createTransaction(
  input: CreateTransferInput
): CompletedTransfer {
  const { draft, status } = input;
  if (!draft.recipient) {
    throw new Error("Recipient is required");
  }

  const transaction: CompletedTransfer = {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    status,
    sendAmount: draft.sendAmount,
    receiveAmount: draft.receiveAmount,
    targetCurrency: draft.targetCurrency,
    destinationCountryName: draft.destinationCountryName,
    exchangeRate: draft.exchangeRate,
    fee: draft.transferFee,
    discount: draft.discount,
    totalPaid: draft.totalAmount,
    serviceType: draft.serviceType,
    deliverySpeed: draft.deliverySpeed,
    senderBank: draft.paymentBank,
    recipient: draft.recipient,
  };

  transactions.unshift(transaction);
  return transaction;
}

export function rateTransaction(
  input: RateTransferInput
): CompletedTransfer | null {
  const transaction = transactions.find((item) => item.id === input.id);
  if (!transaction) return null;

  transaction.rating = input.rating;
  return transaction;
}
