"use client";

import { useState, type ReactNode } from "react";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ColorModeProvider, type ColorModeProviderProps } from "./color-mode";
import { StoreHydrator } from "./store-hydrator";

interface ProviderProps extends ColorModeProviderProps {
  children: ReactNode;
}

export function Provider({ children, ...colorModeProps }: ProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <ChakraProvider value={defaultSystem}>
      <ColorModeProvider {...colorModeProps}>
        <QueryClientProvider client={queryClient}>
          <StoreHydrator />
          {children}
        </QueryClientProvider>
      </ColorModeProvider>
    </ChakraProvider>
  );
}
