"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  HStack,
  RatingGroup,
  Text,
  VStack,
} from "@chakra-ui/react";
import { CheckCircle2 } from "lucide-react";
import { Link as ChakraLink } from "@chakra-ui/react";
import { useRateTransfer } from "@/hooks/use-transactions";
import { useTransferGuard } from "@/hooks/use-transfer-guard";
import { useTranslate } from "@/hooks/use-translate";
import { formatDate, formatForeign, formatIdr } from "@/lib/format";
import { useTransferStore } from "@/store/useTransferStore";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <HStack justify="space-between" fontSize="sm">
      <Text color="fg.muted">{label}</Text>
      <Text fontWeight="medium" textAlign="right">
        {value}
      </Text>
    </HStack>
  );
}

const RATING_VALUES = [1, 2, 3, 4, 5] as const;
const RATING_EMOJI: Record<number, string> = {
  1: "😡",
  2: "😠",
  3: "😐",
  4: "😊",
  5: "😍",
};

export function SuccessPanel() {
  const router = useRouter();
  const { t } = useTranslate();
  const hydrated = useTransferGuard("success");
  const transfer = useTransferStore((s) => s.lastCompleted);
  const resetDraft = useTransferStore((s) => s.resetDraft);
  const rateTransfer = useRateTransfer();
  const [ratingOverride, setRatingOverride] = useState<{
    id: string;
    value: number;
  } | null>(null);

  if (!hydrated || !transfer) return null;

  const rating =
    ratingOverride?.id === transfer.id
      ? ratingOverride.value
      : (transfer.rating ?? 0);

  return (
    <VStack align="stretch" gap={6}>
      <VStack align="center" textAlign="center" gap={2} py={4}>
        <CheckCircle2
          size={56}
          color="var(--chakra-colors-green-500)"
          aria-hidden
        />
        <Text fontSize="2xl" fontWeight="bold">
          {t("success.title")}
        </Text>
        <Text fontSize="sm" color="fg.muted">
          {t("success.subtitle")}
        </Text>
      </VStack>

      <Box bg="bg.panel" borderRadius="xl" borderWidth="1px" p={4}>
        <VStack align="stretch" gap={3}>
          <DetailRow
            label={t("success.reference")}
            value={transfer.id.slice(0, 8)}
          />
          <DetailRow
            label={t("success.date")}
            value={formatDate(transfer.date)}
          />
          <DetailRow
            label={t("success.status")}
            value={t(`status.${transfer.status}`)}
          />
          <DetailRow
            label={t("success.sent")}
            value={`${formatIdr(transfer.sendAmount)} → ${formatForeign(transfer.receiveAmount, transfer.targetCurrency)}`}
          />
          <DetailRow
            label={t("success.to")}
            value={transfer.recipient.fullName}
          />
          <DetailRow
            label={t("review.account")}
            value={transfer.recipient.accountNumber}
          />
          <DetailRow
            label={t("success.totalPaid")}
            value={formatIdr(transfer.totalPaid)}
          />
        </VStack>
      </Box>

      <Box bg="bg.panel" borderRadius="xl" borderWidth="1px" p={4}>
        <RatingGroup.Root
          count={5}
          value={rating}
          colorPalette="orange"
          onValueChange={(details) => {
            const next = details.value;
            setRatingOverride({ id: transfer.id, value: next });
            rateTransfer.mutate(
              { id: transfer.id, rating: next },
              { onError: () => setRatingOverride(null) }
            );
          }}
        >
          <RatingGroup.HiddenInput />
          <RatingGroup.Label fontSize="sm" fontWeight="semibold">
            {t("success.rate")}{" "}
          </RatingGroup.Label>
          <RatingGroup.Control>
            {RATING_VALUES.map((value) => (
              <RatingGroup.Item
                key={value}
                index={value}
                minW="9"
                filter={{ base: "grayscale(1)", _checked: "revert" }}
                transition="scale 0.1s"
                _hover={{ scale: "1.1" }}
              >
                {RATING_EMOJI[value]}
              </RatingGroup.Item>
            ))}
          </RatingGroup.Control>
        </RatingGroup.Root>
      </Box>

      <HStack justify="space-between" gap={3}>
        <Button asChild variant="outline">
          <ChakraLink href="/history">{t("success.viewHistory")}</ChakraLink>
        </Button>
        <Button
          colorPalette="blue"
          onClick={() => {
            resetDraft();
            router.push("/");
          }}
        >
          {t("success.newTransfer")}
        </Button>
      </HStack>
    </VStack>
  );
}
