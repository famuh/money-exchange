"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Link as ChakraLink } from "@chakra-ui/react";
import { ArrowRight, History } from "lucide-react";
import { Container, Flex, Text } from "@chakra-ui/react";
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
          Topremit
        </Text>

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
          History
          <ArrowRight size={14} aria-hidden />
        </ChakraLink>
      </Flex>

      <Container as="main" maxW="md" flex="1" py={6} px={4}>
        {step ? <Stepper current={step} /> : null}
        {children}
      </Container>
    </Flex>
  );
}
