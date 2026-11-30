import { useQuery } from "@tanstack/react-query";
import { getCountries } from "@/lib/api/countries";
import { queryKeys } from "@/lib/api/keys";

export function useCountries() {
  return useQuery({
    queryKey: queryKeys.countries,
    queryFn: getCountries,
    staleTime: 1000 * 60 * 60,
  });
}
