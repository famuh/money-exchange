"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  Field,
  HStack,
  NativeSelect,
  Skeleton,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  ArrowRight,
  ArrowUpDown,
  Building2,
  Clock,
  Wallet,
  Zap,
} from "lucide-react";
import { useCountries } from "@/hooks/use-countries";
import { useExchangeRate } from "@/hooks/use-exchange-rate";
import { calculateFee, calculateTotal } from "@/lib/fees";
import { formatIdr } from "@/lib/format";
import { useTransferStore } from "@/store/useTransferStore";
import type { DeliverySpeed, ServiceType } from "@/types/transfer.types";
import { AmountInputs } from "./amount-inputs";
import { OptionCards } from "./option-cards";
import { StateView } from "@/components/ui/state-view";

const SERVICES = [
  {
    value: "bank" as const,
    label: "Bank Transfer",
    icon: <Building2 size={16} aria-hidden />,
  },
  {
    value: "ewallet" as const,
    label: "E-Wallet",
    icon: <Wallet size={16} aria-hidden />,
  },
];

const SPEEDS = [
  {
    value: "instant" as const,
    label: "Instant",
    description: "20 minutes",
    icon: <Zap size={16} aria-hidden />,
  },
  {
    value: "normal" as const,
    label: "Normal",
    description: "1 banking day",
    icon: <Clock size={16} aria-hidden />,
  },
];

export function CalculatorForm() {
  const router = useRouter();
  const draft = useTransferStore((s) => s.draft);
  const updateDraft = useTransferStore((s) => s.updateDraft);

  const countriesQuery = useCountries();
  const rateQuery = useExchangeRate(draft.targetCurrency);
  const rate = rateQuery.data?.rate ?? 0;

  const [sendInput, setSendInput] = useState(
    draft.sendAmount > 0 ? String(draft.sendAmount) : "1000000"
  );
  const [receiveInput, setReceiveInput] = useState(
    draft.receiveAmount > 0 ? String(draft.receiveAmount) : ""
  );
  const [lastEdited, setLastEdited] = useState<"send" | "receive">("send");

  const numericSend = Number(sendInput) || 0;
  const numericReceive = Number(receiveInput) || 0;
  const derivedReceive =
    lastEdited === "send" && numericSend > 0 && rate > 0
      ? (numericSend * rate).toFixed(2)
      : receiveInput;
  const derivedSend =
    lastEdited === "receive" && numericReceive > 0 && rate > 0
      ? String(Math.round(numericReceive / rate))
      : sendInput;
  const effectiveSend = Number(derivedSend) || 0;
  const effectiveReceive = Number(derivedReceive) || 0;

  const fee = calculateFee(draft.serviceType, draft.deliverySpeed);
  const total = calculateTotal(effectiveSend, fee, 0);

  function handleSendChange(raw: string) {
    setSendInput(raw.replace(/[^\d]/g, ""));
    setLastEdited("send");
  }

  function handleReceiveChange(raw: string) {
    setReceiveInput(raw.replace(/[^\d.]/g, ""));
    setLastEdited("receive");
  }

  function handleContinue() {
    updateDraft({
      sendAmount: effectiveSend,
      receiveAmount: effectiveReceive,
      exchangeRate: rate,
      transferFee: fee,
      discount: 0,
      totalAmount: total,
    });
    router.push("/recipient");
  }

  return (
    <VStack align="stretch" gap={6}>
      <Box>
        <Text fontSize="2xl" fontWeight="bold" letterSpacing="-0.02em">
          How much are you sending?
        </Text>
        <Text fontSize="sm" color="fg.muted" mt={1}>
          Transparent rates with no hidden fees.
        </Text>
      </Box>

      <StateView
        isLoading={countriesQuery.isLoading}
        error={countriesQuery.error}
        isEmpty={(countriesQuery.data?.length ?? 0) === 0}
        emptyMessage="No destination countries available."
        onRetry={() => void countriesQuery.refetch()}
      >
        <Field.Root>
          <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
            Destination Country
          </Field.Label>
          <NativeSelect.Root size="lg">
            <NativeSelect.Field
              value={draft.destinationCountry}
              onChange={(event) => {
                const selected = countriesQuery.data?.find(
                  (country) => country.code === event.target.value
                );
                if (!selected) return;
                updateDraft({
                  destinationCountry: selected.code,
                  destinationCountryName: selected.name,
                  targetCurrency: selected.currency,
                });
              }}
            >
              {(countriesQuery.data ?? []).map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name} ({country.currency})
                </option>
              ))}
            </NativeSelect.Field>
          </NativeSelect.Root>
        </Field.Root>
      </StateView>

      <Card.Root variant="outline" borderRadius="xl">
        <Card.Body p={4}>
          <VStack align="stretch" gap={3}>
            <AmountInputs
              sendValue={derivedSend}
              receiveValue={derivedReceive}
              currency={draft.targetCurrency}
              onSendChange={handleSendChange}
              onReceiveChange={handleReceiveChange}
            />

            {/* Kurs */}
            <HStack justify="space-between" fontSize="xs">
              <HStack color="blue.600" fontWeight="semibold">
                <ArrowUpDown size={14} aria-hidden />
                {rateQuery.isLoading ? (
                  <Skeleton h="16px" w="160px" />
                ) : rateQuery.error ? (
                  <Text color="red.500">Rate unavailable. Retry later</Text>
                ) : (
                  <Text>
                    1 IDR = {rate.toFixed(6)} {draft.targetCurrency}
                  </Text>
                )}
              </HStack>
            </HStack>
          </VStack>
        </Card.Body>
      </Card.Root>

      <OptionCards
        label="DELIVERY METHOD"
        options={SERVICES}
        value={draft.serviceType}
        onChange={(value: ServiceType) => updateDraft({ serviceType: value })}
      />

      <OptionCards
        label="TRANSFER SPEED"
        options={SPEEDS}
        value={draft.deliverySpeed}
        onChange={(value: DeliverySpeed) =>
          updateDraft({ deliverySpeed: value })
        }
      />

      <Box bg="bg.panel" p={4} borderRadius="xl" borderWidth="1px">
        <VStack align="stretch" gap={2} fontSize="sm">
          <HStack justify="space-between" color="GrayText">
            <Text>Sent Amount</Text>
            <Text fontWeight="medium" color="fg.muted">
              {formatIdr(effectiveSend)}
            </Text>
          </HStack>

          <HStack justify="space-between" color="GrayText">
            <Text>Fee</Text>
            <Text fontWeight="medium">{formatIdr(fee)}</Text>
          </HStack>
          <HStack justify="space-between" fontWeight="bold" fontSize="md">
            <Text>Total Amount</Text>
            <Text color="blue.600">{formatIdr(total)}</Text>
          </HStack>
        </VStack>
      </Box>

      <Button
        size="lg"
        colorPalette="blue"
        borderRadius="xl"
        disabled={effectiveSend <= 0 || rate <= 0}
        onClick={handleContinue}
      >
        Continue
        <ArrowRight size={18} aria-hidden />
      </Button>
    </VStack>
  );
}
