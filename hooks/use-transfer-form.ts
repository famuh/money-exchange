"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useTranslate } from "@/hooks/use-translate";
import {
  recipientSchema,
  type RecipientFormData,
} from "@/schemas/recipient.schema";
import { useTransferStore } from "@/store/useTransferStore";
import type { RecipientData } from "@/types/transfer.types";

const EMPTY_FORM: RecipientFormData = {
  bankName: "",
  accountNumber: "",
  fullName: "",
  transferPurpose: "",
  email: "",
  note: "",
};

function toFormValues(recipient: RecipientData | null): RecipientFormData {
  if (!recipient) return EMPTY_FORM;
  return {
    bankName: recipient.bankName,
    accountNumber: recipient.accountNumber,
    fullName: recipient.fullName,
    transferPurpose: recipient.transferPurpose,
    email: recipient.email ?? "",
    note: recipient.note ?? "",
  };
}

export function useTransferForm() {
  const router = useRouter();
  const { t } = useTranslate();
  const recipient = useTransferStore((s) => s.draft.recipient);
  const setRecipient = useTransferStore((s) => s.setRecipient);

  const resolver = useMemo(() => yupResolver(recipientSchema(t)), [t]);
  const { reset, ...form } = useForm<RecipientFormData>({
    resolver,
    defaultValues: toFormValues(recipient),
    mode: "onBlur",
  });

  // Draft dari localStorage baru masuk setelah hydration; samakan dengan form.
  useEffect(() => {
    reset(toFormValues(recipient));
  }, [recipient, reset]);

  const onSubmit = form.handleSubmit((values) => {
    setRecipient(values);
    router.push("/review");
  });

  return { ...form, onSubmit };
}
