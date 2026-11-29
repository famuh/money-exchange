export interface ExchangeRate {
  currency: string;
  /** Amount of destination currency received for 1 IDR. */
  rate: number;
  updatedAt: string;
}

export interface ExchangeRateRequest {
  currency: string;
}
