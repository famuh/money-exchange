"use client";

import { useMemo } from "react";
import { Link as ChakraLink } from "@chakra-ui/react";
import {
  Box,
  Button,
  Field,
  HStack,
  Input,
  NativeSelect,
  Text,
  VStack,
} from "@chakra-ui/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Controller } from "react-hook-form";
import { StateView } from "@/components/ui/state-view";
import { useBanks, useTransferPurposes } from "@/hooks/use-banks";
import { useTransferForm } from "@/hooks/use-transfer-form";
import { useTranslate } from "@/hooks/use-translate";
import { useTransferStore } from "@/store/useTransferStore";
import { SearchableSelect } from "./searchable-select";

export function RecipientForm() {
  const { t } = useTranslate();
  const serviceType = useTransferStore((s) => s.draft.serviceType);
  const banksQuery = useBanks(serviceType);
  const purposesQuery = useTransferPurposes();
  const {
    control,
    register,
    onSubmit,
    watch,
    formState: { errors },
  } = useTransferForm();

  const noteLength = watch("note")?.length ?? 0;
  const bankOptions = useMemo(
    () =>
      (banksQuery.data ?? []).map((bank) => ({
        value: bank.name,
        label: bank.name,
      })),
    [banksQuery.data]
  );

  return (
    <VStack as="form" onSubmit={onSubmit} align="stretch" gap={6}>
      <Box>
        <Text fontSize="2xl" fontWeight="bold" letterSpacing="-0.02em">
          {t("recipient.title")}
        </Text>
        <Text fontSize="sm" color="fg.muted" mt={1}>
          {t("recipient.subtitle")}
        </Text>
      </Box>

      <StateView
        isLoading={banksQuery.isLoading}
        error={banksQuery.error}
        isEmpty={bankOptions.length === 0}
        emptyMessage={t("recipient.bankEmpty", {
          method: t(serviceType === "bank" ? "method.bank" : "method.ewallet"),
        })}
        onRetry={() => void banksQuery.refetch()}
      >
        <Controller
          name="bankName"
          control={control}
          render={({ field }) => (
            <SearchableSelect
              id="bankName"
              required
              label={
                serviceType === "bank"
                  ? t("recipient.bankName")
                  : t("recipient.ewalletName")
              }
              options={bankOptions}
              value={field.value}
              onChange={field.onChange}
              placeholder={t("recipient.search")}
              error={errors.bankName?.message}
            />
          )}
        />
      </StateView>

      <Field.Root invalid={Boolean(errors.accountNumber)}>
        <HStack justify="space-between" mb={1}>
          <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
            {t("recipient.accountNumber")}
          </Field.Label>
          <Field.Label color="red.500" fontWeight="bold">
            *
          </Field.Label>
        </HStack>
        <Controller
          name="accountNumber"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              inputMode="numeric"
              autoComplete="off"
              placeholder="1234567890"
              onChange={(event) =>
                field.onChange(event.target.value.replace(/\D/g, ""))
              }
            />
          )}
        />
        {errors.accountNumber ? (
          <Field.ErrorText>{errors.accountNumber.message}</Field.ErrorText>
        ) : null}
      </Field.Root>

      <Field.Root invalid={Boolean(errors.fullName)}>
        <HStack justify="space-between" mb={1}>
          <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
            {t("recipient.fullName")}
          </Field.Label>
          <Field.Label color="red.500" fontWeight="bold">
            *
          </Field.Label>
        </HStack>
        <Input
          {...register("fullName")}
          placeholder={t("recipient.fullNamePlaceholder")}
        />
        {errors.fullName ? (
          <Field.ErrorText>{errors.fullName.message}</Field.ErrorText>
        ) : null}
      </Field.Root>

      <Field.Root invalid={Boolean(errors.transferPurpose)}>
        <HStack justify="space-between" mb={1}>
          <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
            {t("recipient.purpose")}
          </Field.Label>
          <Field.Label color="red.500" fontWeight="bold">
            *
          </Field.Label>
        </HStack>
        <NativeSelect.Root size="lg">
          <NativeSelect.Field {...register("transferPurpose")}>
            <option value="">{t("recipient.selectPurpose")}</option>
            {(purposesQuery.data ?? []).map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose}
              </option>
            ))}
          </NativeSelect.Field>
        </NativeSelect.Root>
        {errors.transferPurpose ? (
          <Field.ErrorText>{errors.transferPurpose.message}</Field.ErrorText>
        ) : null}
      </Field.Root>

      <Field.Root invalid={Boolean(errors.email)}>
        <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
          {t("recipient.email")}
        </Field.Label>
        <Input
          {...register("email")}
          type="email"
          placeholder="name@example.com"
        />
        {errors.email ? (
          <Field.ErrorText>{errors.email.message}</Field.ErrorText>
        ) : null}
      </Field.Root>

      <Field.Root invalid={Boolean(errors.note)}>
        <HStack justify="space-between">
          <Field.Label fontSize="xs" fontWeight="semibold" color="fg.muted">
            {t("recipient.note")}
          </Field.Label>
          <Text fontSize="xs" color="fg.muted">
            {noteLength}/255
          </Text>
        </HStack>
        <Input
          {...register("note")}
          placeholder={t("recipient.notePlaceholder")}
        />
        {errors.note ? (
          <Field.ErrorText>{errors.note.message}</Field.ErrorText>
        ) : null}
      </Field.Root>

      <HStack justify="space-between" gap={3}>
        <Button asChild variant="ghost">
          <ChakraLink href="/">
            <ArrowLeft size={16} aria-hidden />
            {t("back")}
          </ChakraLink>
        </Button>
        <Button type="submit" colorPalette="blue" size="lg">
          {t("recipient.continue")}
          <ArrowRight size={18} aria-hidden />
        </Button>
      </HStack>
    </VStack>
  );
}
