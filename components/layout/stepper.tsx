"use client";

import { Box, Circle, Flex, Text } from "@chakra-ui/react";
import { useTranslate } from "@/hooks/use-translate";
import type { TranslationKey } from "@/lib/i18n";

const STEPS: TranslationKey[] = [
  "step.calculator",
  "step.recipient",
  "step.review",
  "step.success",
];

export function Stepper({ current }: { current: 1 | 2 | 3 | 4 }) {
  const { t } = useTranslate();

  return (
    <Flex align="center" gap={1} aria-label={t("progress")} mb={6}>
      {STEPS.map((key, index) => {
        const step = index + 1;
        const active = step === current;
        const done = step < current;
        const label = t(key);

        return (
          <Box key={key} flex="1" minW={0}>
            <Flex align="center" gap={2}>
              <Circle
                size="6"
                flexShrink={0}
                fontSize="xs"
                fontWeight="bold"
                bg={active ? "blue.500" : done ? "green.500" : "gray.200"}
                color={active || done ? "white" : "fg.muted"}
                aria-current={active ? "step" : undefined}
              >
                {done ? "✓" : step}
              </Circle>
              <Text
                fontSize="xs"
                fontWeight={active ? "bold" : "medium"}
                color={active ? "blue.600" : "fg.muted"}
                truncate
              >
                {label}
              </Text>
            </Flex>
          </Box>
        );
      })}
    </Flex>
  );
}
