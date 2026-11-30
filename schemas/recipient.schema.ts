import * as yup from "yup";
import type { Translate } from "@/lib/i18n";

export const recipientSchema = (t: Translate) =>
  yup.object({
    bankName: yup.string().trim().required(t("validation.bankName")),

    accountNumber: yup
      .string()
      .trim()
      .required(t("validation.accountNumber"))
      .matches(/^\d+$/, t("validation.accountNumberDigits")),

    fullName: yup.string().trim().required(t("validation.fullName")),

    transferPurpose: yup.string().trim().required(t("validation.purpose")),

    email: yup
      .string()
      .trim()
      .email(t("validation.email"))
      .optional()
      .default(""),

    note: yup.string().max(255, t("validation.note")).optional().default(""),
  });

export type RecipientFormData = yup.InferType<
  ReturnType<typeof recipientSchema>
>;
