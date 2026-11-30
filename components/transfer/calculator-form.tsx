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
import { StateView } from "@/components/ui/state-view";
import { useCountries } from "@/hooks/use-countries";
import { useExchangeRate } from "@/hooks/use-exchange-rate";
import { useTranslate } from "@/hooks/use-translate";
import { calculateFee, calculateTotal } from "@/lib/fees";
import { formatIdr } from "@/lib/format";
import { useTransferStore } from "@/store/useTransferStore";
import type { DeliverySpeed, ServiceType } from "@/types/transfer.types";
import { AmountInputs } from "./amount-inputs";
import { OptionCards } from "./option-cards";

const SERVICES = [
  {
    value: "bank" as const,
    label: "method.bank" as const,
    icon: <Building2 size={16} aria-hidden />,
  },
  {
    value: "ewallet" as const,
    label: "method.ewallet" as const,
    icon: <Wallet size={16} aria-hidden />,
  },
];

const SPEEDS = [
  {
    value: "instant" as const,
    label: "speed.instant" as const,
    description: "speed.instantDesc" as const,
    icon: <Zap size={16} aria-hidden />,
  },
  {
    value: "normal" as const,
    label: "speed.normal" as const,
    description: "speed.normalDesc" as const,
    icon: <Clock size={16} aria-hidden />,
  },
];

export function CalculatorForm() {
  const router = useRouter();
  const { t } = useTranslate();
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
          {t("calc.title")}
        </Text>
        <Text fontSize="sm" color="fg.muted" mt={1}>
          {t("calc.subtitle")}
        </Text>
      </Box>

      <StateView
        isLoading={countriesQuery.isLoading}
        error={countriesQuery.error}
        isEmpty={(countriesQuery.data?.length ?? 0) === 0}
        emptyMessage={t("calc.countryEmpty")}
        onRetry={() => void countriesQuery.refetch()}
      >
        <Field.Root>
          <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
            {t("calc.country")}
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
              {(countriesQuery.data ?? []).map((country, index) => (
                <option
                  key={`${country.code}-${index + 1}`}
                  value={country.code}
                >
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

            <HStack justify="space-between" fontSize="xs">
              <HStack color="blue.600" fontWeight="semibold">
                <ArrowUpDown size={14} aria-hidden />
                {rateQuery.isLoading ? (
                  <Skeleton h="16px" w="160px" />
                ) : rateQuery.error ? (
                  <Text color="red.500">{t("calc.rateUnavailable")}</Text>
                ) : (
                  <Text>
                    {t("calc.rateValue", {
                      rate: rate.toFixed(6),
                      currency: draft.targetCurrency,
                    })}
                  </Text>
                )}
              </HStack>
            </HStack>
          </VStack>
        </Card.Body>
      </Card.Root>

      <OptionCards
        label="calc.deliveryMethod"
        options={SERVICES}
        value={draft.serviceType}
        onChange={(value: ServiceType) => updateDraft({ serviceType: value })}
      />

      <OptionCards
        label="calc.transferSpeed"
        options={SPEEDS}
        value={draft.deliverySpeed}
        onChange={(value: DeliverySpeed) =>
          updateDraft({ deliverySpeed: value })
        }
      />

      <Box bg="bg.panel" p={4} borderRadius="xl" borderWidth="1px">
        <VStack align="stretch" gap={2} fontSize="sm">
          <HStack justify="space-between" color="GrayText">
            <Text>{t("calc.sentAmount")}</Text>
            <Text fontWeight="medium" color="fg.muted">
              {formatIdr(effectiveSend)}
            </Text>
          </HStack>

          <HStack justify="space-between" color="GrayText">
            <Text>{t("calc.fee")}</Text>
            <Text fontWeight="medium">{formatIdr(fee)}</Text>
          </HStack>
          <HStack justify="space-between" fontWeight="bold" fontSize="md">
            <Text>{t("calc.totalAmount")}</Text>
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
        {t("continue")}
        <ArrowRight size={18} aria-hidden />
      </Button>
    </VStack>
  );
}
