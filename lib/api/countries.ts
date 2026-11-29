import type { CountryOption } from "@/types/countries.type";
import { apiFetch } from "./client";

export function getCountries(): Promise<CountryOption[]> {
  return apiFetch<CountryOption[]>("/api/countries");
}
