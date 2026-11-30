"use client";

import { useMemo } from "react";
import { createListCollection } from "@ark-ui/react/combobox";
import { Combobox, Field, HStack } from "@chakra-ui/react";
import { useTranslate } from "@/hooks/use-translate";

export interface SelectOption {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  id: string;
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
}

export function SearchableSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder,
  error,
  required = false,
}: SearchableSelectProps) {
  const { t } = useTranslate();
  const collection = useMemo(
    () => createListCollection({ items: options }),
    [options]
  );
  const selectedLabel =
    options.find((option) => option.value === value)?.label ?? "";

  return (
    <Field.Root invalid={Boolean(error)}>
      <HStack justify="space-between" mb={1}>
        <Field.Label htmlFor={id}>{label}</Field.Label>
        <Field.Label color="red.500" fontWeight="bold">
          {required ? "*" : ""}
        </Field.Label>
      </HStack>

      <Combobox.Root
        key={value || "empty"}
        collection={collection}
        value={value ? [value] : []}
        onValueChange={(details) => onChange(details.value[0] ?? "")}
        defaultInputValue={selectedLabel}
        inputBehavior="autocomplete"
        selectionBehavior="replace"
        openOnClick
        invalid={Boolean(error)}
        name={id}
      >
        <Combobox.Control>
          <Combobox.Input
            id={id}
            placeholder={placeholder}
            onBlur={(event) => {
              const typed = event.currentTarget.value.trim().toLowerCase();
              if (value && typed !== selectedLabel.toLowerCase()) {
                onChange("");
              }
            }}
          />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>

        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>{t("recipient.noResults")}</Combobox.Empty>
            {collection.items.map((item) => (
              <Combobox.Item key={item.value} item={item}>
                <Combobox.ItemText>{item.label}</Combobox.ItemText>
                <Combobox.ItemIndicator />
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox.Positioner>
      </Combobox.Root>

      {error ? <Field.ErrorText>{error}</Field.ErrorText> : null}
    </Field.Root>
  );
}
