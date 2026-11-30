import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/api/keys";
import { getVouchers } from "@/lib/api/vouchers";

export function useVouchers() {
  return useQuery({
    queryKey: queryKeys.vouchers,
    queryFn: getVouchers,
    staleTime: Infinity,
  });
}
