"use client";

import type { ReactNode } from "react";
import { Alert, Box, Button, Spinner, Text } from "@chakra-ui/react";
import { useTranslate } from "@/hooks/use-translate";
import { toErrorMessage } from "@/lib/api/client";

interface StateViewProps {
  isLoading: boolean;
  error: unknown;
  isEmpty?: boolean;
  emptyMessage?: string;
  onRetry?: () => void;
  children: ReactNode;
}

export function StateView({
  isLoading,
  error,
  isEmpty = false,
  emptyMessage,
  onRetry,
  children,
}: StateViewProps) {
  const { t } = useTranslate();

  if (isLoading) {
    return (
      <Box py={10} textAlign="center" aria-busy="true">
        <Spinner size="lg" colorPalette="blue" />
        <Text mt={3} fontSize="sm" color="fg.muted">
          {t("loading")}
        </Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert.Root status="error" borderRadius="lg">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{t("loadError")}</Alert.Title>
          <Alert.Description>{toErrorMessage(error)}</Alert.Description>
        </Alert.Content>
        {onRetry ? (
          <Button size="xs" variant="outline" onClick={onRetry}>
            {t("retry")}
          </Button>
        ) : null}
      </Alert.Root>
    );
  }

  if (isEmpty) {
    return (
      <Alert.Root status="info" borderRadius="lg">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Description>
            {emptyMessage ?? t("emptyDefault")}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    );
  }

  return <>{children}</>;
}
