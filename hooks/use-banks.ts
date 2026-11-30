import { useQuery } from "@tanstack/react-query";
import {
  getBanks,
  getPaymentBanks,
  getTransferPurposes,
} from "@/lib/api/banks";
import { queryKeys } from "@/lib/api/keys";
import type { BankOption } from "@/types/bank.types";

export function useBanks(type?: BankOption["type"]) {
  return useQuery({
    queryKey: queryKeys.banks(type),
    queryFn: () => getBanks(type),
    staleTime: Infinity,
  });
}

export function usePaymentBanks() {
  return useQuery({
    queryKey: queryKeys.paymentBanks,
    queryFn: getPaymentBanks,
    staleTime: Infinity,
  });
}

export function useTransferPurposes() {
  return useQuery({
    queryKey: queryKeys.transferPurposes,
    queryFn: getTransferPurposes,
    staleTime: Infinity,
  });
}
