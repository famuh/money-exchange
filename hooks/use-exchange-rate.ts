import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/keys";
import { getExchangeRate } from "@/lib/api/rates";

export const RATE_STALE_TIME = 1000 * 60 * 5;

export function useExchangeRate(currency: string) {
  return useQuery({
    queryKey: queryKeys.exchangeRate(currency),
    queryFn: () => getExchangeRate(currency),
    enabled: currency.length > 0,
    staleTime: RATE_STALE_TIME,
  });
}
