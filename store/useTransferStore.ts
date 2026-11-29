import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  AppliedVoucher,
  RecipientData,
  TransferDraft,
} from "@/types/transfer.types";
import type { CompletedTransfer } from "@/types/transaction.types";

interface TransferState {
  draft: TransferDraft;
  lastCompleted: CompletedTransfer | null;
  history: CompletedTransfer[];
  hasHydrated: boolean;

  updateDraft: (patch: Partial<TransferDraft>) => void;
  setRecipient: (recipient: RecipientData) => void;
  setPaymentBank: (bankCode: string) => void;
  applyVoucher: (voucher: AppliedVoucher | null) => void;
  setCompletedTransfer: (transfer: CompletedTransfer) => void;
  rateTransfer: (id: string, rating: number) => void;
  resetDraft: () => void;
  setHydrated: (hydrated: boolean) => void;
}

const INITIAL_DRAFT: TransferDraft = {
  destinationCountry: "MY",
  destinationCountryName: "Malaysia",
  targetCurrency: "MYR",
  sendAmount: 0,
  receiveAmount: 0,
  exchangeRate: 0.000285,
  serviceType: "bank",
  deliverySpeed: "instant",
  transferFee: 65_000,
  discount: 0,
  totalAmount: 0,
  recipient: null,
  paymentBank: "",
  voucher: null,
};

export const useTransferStore = create<TransferState>()(
  persist(
    (set) => ({
      draft: INITIAL_DRAFT,
      lastCompleted: null,
      history: [],
      hasHydrated: false,

      updateDraft: (patch) =>
        set((state) => ({ draft: { ...state.draft, ...patch } })),

      setRecipient: (recipient) =>
        set((state) => ({ draft: { ...state.draft, recipient } })),

      setPaymentBank: (paymentBank) =>
        set((state) => ({ draft: { ...state.draft, paymentBank } })),

      applyVoucher: (voucher) =>
        set((state) => ({
          draft: {
            ...state.draft,
            voucher,
            discount: voucher?.discount ?? 0,
          },
        })),

      setCompletedTransfer: (transfer) =>
        set((state) => ({
          lastCompleted: transfer,
          history: [transfer, ...state.history],
        })),

      rateTransfer: (id, rating) =>
        set((state) => ({
          lastCompleted:
            state.lastCompleted?.id === id
              ? { ...state.lastCompleted, rating }
              : state.lastCompleted,
          history: state.history.map((item) =>
            item.id === id ? { ...item, rating } : item
          ),
        })),

      resetDraft: () => set({ draft: INITIAL_DRAFT, lastCompleted: null }),

      setHydrated: (hydrated) => set({ hasHydrated: hydrated }),
    }),
    {
      name: "topremit-transfer-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        draft: state.draft,
        lastCompleted: state.lastCompleted,
        history: state.history,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
