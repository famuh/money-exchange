import { useQuery } from "@tanstack/react-query";
import { getCountries } from "@/lib/api/countries";
import { queryKeys } from "@/lib/api/keys";

export const COUNTRIES_STALE_TIME = 1000 * 60 * 60;

export function useCountries() {
  return useQuery({
    queryKey: queryKeys.countries,
    queryFn: getCountries,
    staleTime: COUNTRIES_STALE_TIME,
  });
}
