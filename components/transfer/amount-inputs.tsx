"use client";

import {
  Badge,
  Field,
  HStack,
  Input,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";

interface AmountInputsProps {
  sendValue: string;
  receiveValue: string;
  currency: string;
  onSendChange: (value: string) => void;
  onReceiveChange: (value: string) => void;
}

export function AmountInputs({
  sendValue,
  receiveValue,
  currency,
  onSendChange,
  onReceiveChange,
}: AmountInputsProps) {
  return (
    <VStack align="stretch" gap={4}>
      <Field.Root>
        <Field.Label fontSize="xs" color="fg.muted">
          Kamu Mengirim
        </Field.Label>
        <HStack>
          <Input
            size="lg"
            fontSize="2xl"
            fontWeight="bold"
            inputMode="numeric"
            value={sendValue}
            placeholder="0"
            onChange={(event) => onSendChange(event.target.value)}
          />
          <Badge size="lg" colorPalette="red" px={3} py={1.5}>
            IDR
          </Badge>
        </HStack>
      </Field.Root>

      <Separator />

      <Field.Root>
        <Field.Label fontSize="xs" color="fg.muted">
          Penerima Menerima
        </Field.Label>
        <HStack>
          <Input
            size="lg"
            fontSize="2xl"
            fontWeight="bold"
            color="blue.600"
            inputMode="decimal"
            value={receiveValue}
            placeholder="0.00"
            onChange={(event) => onReceiveChange(event.target.value)}
          />
          <Badge size="lg" colorPalette="blue" px={3} py={1.5}>
            {currency}
          </Badge>
        </HStack>
      </Field.Root>

      <Text fontSize="xs" color="fg.muted">
        Kurs {currency} terhadap IDR
      </Text>
    </VStack>
  );
}
