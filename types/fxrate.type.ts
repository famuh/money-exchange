export interface ExchangeRate {
  currency: string;
  // Jumlah mata uang tujuan untuk 1 IDR.
  rate: number;
  updatedAt: string;
}

export interface ExchangeRateRequest {
  currency: string;
}
