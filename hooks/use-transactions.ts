import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createTransaction,
  getTransactions,
  rateTransaction,
} from "@/lib/api/transactions";
import { queryKeys } from "@/lib/api/keys";
import { useTransferStore } from "@/store/useTransferStore";

export function useTransactions() {
  return useQuery({
    queryKey: queryKeys.transactions,
    queryFn: getTransactions,
    staleTime: 30_000,
  });
}

export function useCreateTransfer() {
  const queryClient = useQueryClient();
  const setCompletedTransfer = useTransferStore((s) => s.setCompletedTransfer);

  return useMutation({
    mutationFn: createTransaction,
    onSuccess: (transfer) => {
      setCompletedTransfer(transfer);
      void queryClient.invalidateQueries({ queryKey: queryKeys.transactions });
    },
  });
}

export function useRateTransfer() {
  const queryClient = useQueryClient();
  const rateLocal = useTransferStore((s) => s.rateTransfer);

  return useMutation({
    mutationFn: rateTransaction,
    onSuccess: (updated) => {
      rateLocal(updated.id, updated.rating ?? 0);
      void queryClient.invalidateQueries({ queryKey: queryKeys.transactions });
    },
  });
}
