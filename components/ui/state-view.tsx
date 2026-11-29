"use client";

import type { ReactNode } from "react";
import { Alert, Box, Button, Spinner, Text } from "@chakra-ui/react";
import { toErrorMessage } from "@/lib/api/client";

interface StateViewProps {
  isLoading: boolean;
  error: unknown;
  isEmpty?: boolean;
  emptyMessage?: string;
  onRetry?: () => void;
  children: ReactNode;
}

/** Standard loading / error / empty handling for every TanStack Query. */
export function StateView({
  isLoading,
  error,
  isEmpty = false,
  emptyMessage = "Nothing here yet.",
  onRetry,
  children,
}: StateViewProps) {
  if (isLoading) {
    return (
      <Box py={10} textAlign="center" aria-busy="true">
        <Spinner size="lg" colorPalette="blue" />
        <Text mt={3} fontSize="sm" color="fg.muted">
          Loading...
        </Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert.Root status="error" borderRadius="lg">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Could not load data</Alert.Title>
          <Alert.Description>{toErrorMessage(error)}</Alert.Description>
        </Alert.Content>
        {onRetry ? (
          <Button size="xs" variant="outline" onClick={onRetry}>
            Retry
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
          <Alert.Description>{emptyMessage}</Alert.Description>
        </Alert.Content>
      </Alert.Root>
    );
  }

  return <>{children}</>;
}
