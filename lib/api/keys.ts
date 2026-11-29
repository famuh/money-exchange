/** Single source of truth for TanStack Query cache keys. */
export const queryKeys = {
  countries: ["countries"] as const,
  exchangeRate: (currency: string) => ["exchange-rate", currency] as const,
  banks: (type?: string) => ["banks", type ?? "all"] as const,
  paymentBanks: ["payment-banks"] as const,
  transferPurposes: ["transfer-purposes"] as const,
  vouchers: ["vouchers"] as const,
  transactions: ["transactions"] as const,
};
