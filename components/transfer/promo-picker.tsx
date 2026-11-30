"use client";

import { useState } from "react";
import {
  Button,
  Field,
  HStack,
  Input,
  NativeSelect,
  Text,
  VStack,
} from "@chakra-ui/react";
import { StateView } from "@/components/ui/state-view";
import { useVouchers } from "@/hooks/use-vouchers";
import { useTranslate } from "@/hooks/use-translate";
import { calculateDiscount, calculateTotal } from "@/lib/fees";
import { formatIdr } from "@/lib/format";
import { useTransferStore } from "@/store/useTransferStore";

export function PromoPicker() {
  const { t } = useTranslate();
  const vouchersQuery = useVouchers();
  const sendAmount = useTransferStore((s) => s.draft.sendAmount);
  const transferFee = useTransferStore((s) => s.draft.transferFee);
  const applied = useTransferStore((s) => s.draft.voucher);
  const applyVoucher = useTransferStore((s) => s.applyVoucher);

  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function apply(selectedCode: string) {
    const found = vouchersQuery.data?.find(
      (voucher) =>
        voucher.code.toLowerCase() === selectedCode.trim().toLowerCase()
    );

    if (!found) {
      setError(t("promo.notFound"));
      return;
    }

    setError("");
    applyVoucher({
      code: found.code,
      label: found.label,
      discount: calculateDiscount(found, sendAmount),
    });
  }

  return (
    <VStack align="stretch" gap={3}>
      <Text fontSize="xs" fontWeight="semibold" color="fg.muted">
        {t("promo.title")}
      </Text>

      <StateView
        isLoading={vouchersQuery.isLoading}
        error={vouchersQuery.error}
        isEmpty={(vouchersQuery.data?.length ?? 0) === 0}
        emptyMessage={t("promo.empty")}
        onRetry={() => void vouchersQuery.refetch()}
      >
        <HStack gap={2}>
          <NativeSelect.Root size="sm" flex="1">
            <NativeSelect.Field
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setError("");
              }}
            >
              <option value="">{t("promo.pick")}</option>
              {(vouchersQuery.data ?? []).map((voucher) => (
                <option key={voucher.code} value={voucher.code}>
                  {voucher.code} — {voucher.label}
                </option>
              ))}
            </NativeSelect.Field>
          </NativeSelect.Root>
          <Button size="sm" variant="outline" onClick={() => apply(code)}>
            {t("action.apply")}
          </Button>
        </HStack>
      </StateView>

      <Field.Root invalid={Boolean(error)}>
        <Input
          size="sm"
          value={code}
          placeholder={t("promo.typeCode")}
          onChange={(event) => {
            setCode(event.target.value);
            setError("");
          }}
        />
        {error ? <Field.ErrorText>{error}</Field.ErrorText> : null}
      </Field.Root>

      {applied ? (
        <HStack justify="space-between">
          <Text fontSize="sm" color="green.600">
            {t("promo.applied", { code: applied.code })}
          </Text>
          <HStack gap={3}>
            <Text fontSize="sm" color="green.600">
              −{formatIdr(applied.discount)}
            </Text>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                applyVoucher(null);
                setCode("");
              }}
            >
              {t("action.remove")}
            </Button>
          </HStack>
        </HStack>
      ) : null}

      <Text fontSize="xs" color="fg.muted">
        {t("promo.newTotal", {
          amount: formatIdr(
            calculateTotal(sendAmount, transferFee, applied?.discount ?? 0)
          ),
        })}
      </Text>
    </VStack>
  );
}
