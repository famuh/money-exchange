"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  Alert,
  Box,
  Button,
  Dialog,
  Field,
  HStack,
  NativeSelect,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { Link as ChakraLink } from "@chakra-ui/react";
import { StateView } from "@/components/ui/state-view";
import { usePaymentBanks } from "@/hooks/use-banks";
import { useCreateTransfer } from "@/hooks/use-transactions";
import { useTransferGuard } from "@/hooks/use-transfer-guard";
import { useTranslate } from "@/hooks/use-translate";
import { calculateFee, calculateTotal } from "@/lib/fees";
import { formatDate, formatForeign, formatIdr } from "@/lib/format";
import { toErrorMessage } from "@/lib/api/client";
import { useTransferStore } from "@/store/useTransferStore";
import type { TransferDraft } from "@/types/transfer.types";
import { PromoPicker } from "./promo-picker";

function SummaryRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <HStack justify="space-between" align="start" fontSize="sm">
      <Text color="GrayText">{label}</Text>
      <Text fontWeight="medium" textAlign="right">
        {value}
      </Text>
    </HStack>
  );
}

export function ReviewPanel() {
  const router = useRouter();
  const { t } = useTranslate();
  const hydrated = useTransferGuard("review");
  const draft = useTransferStore((s) => s.draft);
  const updateDraft = useTransferStore((s) => s.updateDraft);
  const setPaymentBank = useTransferStore((s) => s.setPaymentBank);

  const paymentBanksQuery = usePaymentBanks();
  const createTransfer = useCreateTransfer();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const fee = calculateFee(draft.serviceType, draft.deliverySpeed);
  const discount = draft.voucher?.discount ?? 0;
  const total = calculateTotal(draft.sendAmount, fee, discount);

  function confirm() {
    const finalDraft: TransferDraft = {
      ...draft,
      transferFee: fee,
      discount,
      totalAmount: total,
    };

    updateDraft({ transferFee: fee, discount, totalAmount: total });
    setConfirmOpen(false);
    createTransfer.mutate(
      { draft: finalDraft, status: "Completed" },
      { onSuccess: () => router.push("/success") }
    );
  }

  if (!hydrated) return null;

  const recipient = draft.recipient;

  return (
    <VStack align="stretch" gap={6}>
      <Box>
        <Text fontSize="2xl" fontWeight="bold" letterSpacing="-0.02em">
          {t("review.title")}
        </Text>
        <Text fontSize="sm" color="fg.muted" mt={1}>
          {t("review.subtitle")}
        </Text>
      </Box>

      <Box bg="bg.panel" borderRadius="xl" borderWidth="1px" p={4}>
        <VStack align="stretch" gap={3}>
          <SummaryRow
            label={t("review.youSend")}
            value={`${formatIdr(draft.sendAmount)} ${t("review.or")} ${formatForeign(draft.receiveAmount, draft.targetCurrency)}`}
          />
          <SummaryRow
            label={t("review.destination")}
            value={`${draft.destinationCountryName} (${draft.targetCurrency})`}
          />
          <SummaryRow
            label={t("review.rate")}
            value={`1 IDR = ${draft.exchangeRate.toFixed(6)}`}
          />
          <SummaryRow
            label={t("review.method")}
            value={t(
              draft.serviceType === "bank" ? "method.bank" : "method.ewallet"
            )}
          />
          <SummaryRow
            label={t("review.speed")}
            value={t(
              draft.deliverySpeed === "instant"
                ? "speed.instant"
                : "speed.normal"
            )}
          />
          <Separator />
          <SummaryRow label={t("calc.fee")} value={formatIdr(fee)} />
          {discount > 0 ? (
            <SummaryRow
              label={t("review.discount")}
              value={`−${formatIdr(discount)}`}
            />
          ) : null}
          <SummaryRow label={t("review.total")} value={formatIdr(total)} />
        </VStack>
      </Box>

      <Box bg="bg.panel" borderRadius="xl" borderWidth="1px" p={4}>
        <VStack align="stretch" gap={3}>
          <Text fontWeight="bold">{t("review.recipient")}</Text>
          <SummaryRow
            label={t("review.bankWallet")}
            value={recipient?.bankName ?? "-"}
          />
          <SummaryRow
            label={t("review.account")}
            value={recipient?.accountNumber ?? "-"}
          />
          <SummaryRow
            label={t("review.name")}
            value={recipient?.fullName ?? "-"}
          />
          <SummaryRow
            label={t("review.purpose")}
            value={recipient?.transferPurpose ?? "-"}
          />
          {recipient?.email ? (
            <SummaryRow label={t("review.email")} value={recipient.email} />
          ) : null}
          {recipient?.note ? (
            <SummaryRow label={t("review.note")} value={recipient.note} />
          ) : null}
        </VStack>
      </Box>

      <StateView
        isLoading={paymentBanksQuery.isLoading}
        error={paymentBanksQuery.error}
        isEmpty={(paymentBanksQuery.data?.length ?? 0) === 0}
        emptyMessage={t("review.banksEmpty")}
        onRetry={() => void paymentBanksQuery.refetch()}
      >
        <Field.Root>
          <HStack justify="space-between" mb={1}>
            <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
              {t("review.payFrom")}
            </Field.Label>
            <Field.Label color="red.500" fontWeight="bold">
              *
            </Field.Label>
          </HStack>
          <NativeSelect.Root size="lg">
            <NativeSelect.Field
              value={draft.paymentBank}
              onChange={(event) => setPaymentBank(event.target.value)}
            >
              <option value="">{t("review.selectBank")}</option>
              {(paymentBanksQuery.data ?? []).map((bank) => (
                <option key={bank.code} value={bank.name}>
                  {bank.name}
                </option>
              ))}
            </NativeSelect.Field>
          </NativeSelect.Root>
        </Field.Root>
      </StateView>

      <Box bg="bg.panel" borderRadius="xl" borderWidth="1px" p={4}>
        <PromoPicker />
      </Box>

      {createTransfer.isError ? (
        <Alert.Root status="error" borderRadius="lg">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{t("review.failed")}</Alert.Title>
            <Alert.Description>
              {toErrorMessage(createTransfer.error)}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : null}

      <HStack justify="space-between" gap={3}>
        <Button asChild variant="ghost">
          <ChakraLink href="/recipient">
            <ArrowLeft size={16} aria-hidden />
            {t("back")}
          </ChakraLink>
        </Button>
        <Button
          colorPalette="blue"
          size="lg"
          disabled={!draft.paymentBank}
          onClick={() => setConfirmOpen(true)}
        >
          {t("continue")}
          <ArrowRight size={18} aria-hidden />
        </Button>
      </HStack>

      <Dialog.Root
        open={confirmOpen}
        onOpenChange={(details) => setConfirmOpen(details.open)}
      >
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content borderRadius="xl" p={5}>
            <Dialog.Header>
              <Dialog.Title>{t("review.confirmTitle")}</Dialog.Title>
              <Dialog.CloseTrigger />
            </Dialog.Header>
            <Dialog.Body>
              <VStack align="stretch" gap={3}>
                <HStack color="blue.600">
                  <ShieldCheck size={20} aria-hidden />
                  <Text fontSize="sm" fontWeight="semibold">
                    {t("review.confirmQuestion", {
                      amount: formatIdr(total),
                      name: recipient?.fullName ?? "-",
                    })}
                  </Text>
                </HStack>
                <Text fontSize="sm" color="fg.muted">
                  {t("review.confirmNote", {
                    date: formatDate(new Date().toISOString()),
                  })}
                </Text>
              </VStack>
            </Dialog.Body>
            <Dialog.Footer>
              <HStack gap={3} justify="flex-end">
                <Dialog.CloseTrigger asChild>
                  <Button variant="ghost">{t("cancel")}</Button>
                </Dialog.CloseTrigger>
                <Button
                  colorPalette="blue"
                  loading={createTransfer.isPending}
                  onClick={confirm}
                >
                  {t("review.confirmSend")}
                </Button>
              </HStack>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </VStack>
  );
}
