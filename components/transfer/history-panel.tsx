"use client";

import { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Dialog,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { ChevronRight } from "lucide-react";
import { StateView } from "@/components/ui/state-view";
import { useTransactions } from "@/hooks/use-transactions";
import { useTranslate } from "@/hooks/use-translate";
import { formatDate, formatForeign, formatIdr } from "@/lib/format";
import type { CompletedTransfer } from "@/types/transaction.types";

function statusColor(status: CompletedTransfer["status"]) {
  if (status === "Completed") return "green";
  if (status === "Processing") return "blue";
  return "red";
}

export function HistoryPanel() {
  const { t } = useTranslate();
  const transactionsQuery = useTransactions();
  const [selected, setSelected] = useState<CompletedTransfer | null>(null);
  const transactions = transactionsQuery.data ?? [];

  return (
    <VStack align="stretch" gap={6}>
      <Box>
        <Text fontSize="2xl" fontWeight="bold" letterSpacing="-0.02em">
          {t("history.title")}
        </Text>
        <Text fontSize="sm" color="fg.muted" mt={1}>
          {t("history.subtitle")}
        </Text>
      </Box>

      <StateView
        isLoading={transactionsQuery.isLoading}
        error={transactionsQuery.error}
        isEmpty={transactions.length === 0}
        emptyMessage={t("history.empty")}
        onRetry={() => void transactionsQuery.refetch()}
      >
        <VStack align="stretch" gap={3}>
          {transactions.map((transfer) => (
            <Button
              key={transfer.id}
              variant="outline"
              h="auto"
              py={3}
              px={4}
              justifyContent="space-between"
              onClick={() => setSelected(transfer)}
            >
              <VStack align="flex-start" gap={1}>
                <Text fontWeight="bold" fontSize="sm">
                  {transfer.recipient.fullName}
                </Text>
                <Text fontSize="xs" color="fg.muted">
                  {formatDate(transfer.date)} ·{" "}
                  {transfer.destinationCountryName}
                </Text>
              </VStack>
              <HStack gap={2}>
                <VStack align="flex-end" gap={1}>
                  <Text fontSize="sm" fontWeight="bold">
                    {formatForeign(
                      transfer.receiveAmount,
                      transfer.targetCurrency
                    )}
                  </Text>
                  <Badge size="sm" colorPalette={statusColor(transfer.status)}>
                    {t(`status.${transfer.status}`)}
                  </Badge>
                </VStack>
                <ChevronRight size={16} aria-hidden />
              </HStack>
            </Button>
          ))}
        </VStack>
      </StateView>

      <Dialog.Root
        open={selected !== null}
        onOpenChange={(details) => {
          if (!details.open) setSelected(null);
        }}
      >
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content borderRadius="xl" p={5}>
            <Dialog.Header>
              <Dialog.Title>{t("history.details")}</Dialog.Title>
              <Dialog.CloseTrigger />
            </Dialog.Header>
            <Dialog.Body>
              {selected ? (
                <VStack align="stretch" gap={2} fontSize="sm">
                  <Text color="fg.muted">
                    {t("history.reference", { ref: selected.id.slice(0, 8) })}
                  </Text>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("success.date")}</Text>
                    <Text>{formatDate(selected.date)}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("history.recipient")}</Text>
                    <Text fontWeight="medium">
                      {selected.recipient.fullName}
                    </Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("review.account")}</Text>
                    <Text>{selected.recipient.accountNumber}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("success.sent")}</Text>
                    <Text>{formatIdr(selected.sendAmount)}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("history.received")}</Text>
                    <Text>
                      {formatForeign(
                        selected.receiveAmount,
                        selected.targetCurrency
                      )}
                    </Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("history.feeDiscount")}</Text>
                    <Text>
                      {formatIdr(selected.fee)} / {formatIdr(selected.discount)}
                    </Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("success.totalPaid")}</Text>
                    <Text fontWeight="bold">
                      {formatIdr(selected.totalPaid)}
                    </Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="fg.muted">{t("history.rating")}</Text>
                    <Text>
                      {selected.rating ? `${selected.rating}/5` : "-"}
                    </Text>
                  </HStack>
                </VStack>
              ) : null}
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    </VStack>
  );
}
