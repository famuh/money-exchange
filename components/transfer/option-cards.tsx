"use client";

import type { ReactNode } from "react";
import { Button, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { useTranslate } from "@/hooks/use-translate";
import type { TranslationKey } from "@/lib/i18n";

export interface OptionCardItem<T extends string> {
  value: T;
  label: TranslationKey;
  description?: TranslationKey;
  icon: ReactNode;
}

interface OptionCardsProps<T extends string> {
  label: TranslationKey;
  options: readonly OptionCardItem<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function OptionCards<T extends string>({
  label,
  options,
  value,
  onChange,
}: OptionCardsProps<T>) {
  const { t } = useTranslate();

  return (
    <VStack align="stretch" gap={2}>
      <Text fontSize="xs" fontWeight="semibold" color="fg.muted">
        {t(label)}
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
        {options.map((option) => (
          <Button
            key={option.value}
            type="button"
            variant="outline"
            h="auto"
            py={3}
            px={3}
            justifyContent="flex-start"
            aria-pressed={value === option.value}
            borderColor={value === option.value ? "blue.500" : "gray.200"}
            bg={value === option.value ? "blue.50" : "bg.panel"}
            color={value === option.value ? "blue.700" : "fg"}
            onClick={() => onChange(option.value)}
          >
            <VStack align="flex-start" gap={0}>
              <Text
                fontSize="sm"
                fontWeight="bold"
                display="inline-flex"
                gap={2}
              >
                {option.icon}
                {t(option.label)}
              </Text>
              <Text fontSize="xs" color="GrayText" fontWeight="normal">
                {option.description ? t(option.description) : null}
              </Text>
            </VStack>
          </Button>
        ))}
      </SimpleGrid>
    </VStack>
  );
}
