"use client";

import { useCallback } from "react";
import { translate, type Locale, type Translate } from "@/lib/i18n";
import { useLocaleStore } from "@/store/useLocaleStore";

export function useTranslate(): { locale: Locale; t: Translate } {
  const locale = useLocaleStore((s) => s.locale);
  const t = useCallback<Translate>(
    (key, values) => translate(locale, key, values),
    [locale]
  );

  return { locale, t };
}
