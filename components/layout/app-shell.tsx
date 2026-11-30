"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Link as ChakraLink } from "@chakra-ui/react";
import { ArrowRight, History } from "lucide-react";
import { Container, Flex, NativeSelect, Text } from "@chakra-ui/react";
import { useTranslate } from "@/hooks/use-translate";
import { useLocaleStore } from "@/store/useLocaleStore";
import type { Locale } from "@/lib/i18n";
import { Stepper } from "./stepper";

const STEP_BY_PATH: Record<string, 1 | 2 | 3 | 4> = {
  "/": 1,
  "/recipient": 2,
  "/review": 3,
  "/success": 4,
};

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const step = STEP_BY_PATH[pathname];
  const { locale, t } = useTranslate();
  const setLocale = useLocaleStore((s) => s.setLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <Flex direction="column" minH="100dvh" bg="gray.50">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        px={4}
        py={3}
        bg="white"
        borderBottomWidth="1px"
      >
        <Text fontWeight="bold" letterSpacing="-0.02em">
          Money Exchange
        </Text>

        <Flex align="center" gap={3}>
          <NativeSelect.Root size="sm" w="72px">
            <NativeSelect.Field
              aria-label={t("language")}
              value={locale}
              onChange={(event) => setLocale(event.target.value as Locale)}
            >
              <option value="id">ID</option>
              <option value="en">EN</option>
            </NativeSelect.Field>
          </NativeSelect.Root>

          <ChakraLink
            href="/history"
            display="inline-flex"
            alignItems="center"
            gap={1}
            fontSize="sm"
            color={pathname === "/history" ? "blue.600" : "fg.muted"}
            fontWeight="medium"
          >
            <History size={16} aria-hidden />
            {t("history")}
            <ArrowRight size={14} aria-hidden />
          </ChakraLink>
        </Flex>
      </Flex>

      <Container as="main" maxW="md" flex="1" py={6} px={4}>
        {step ? <Stepper current={step} /> : null}
        {children}
      </Container>
    </Flex>
  );
}
