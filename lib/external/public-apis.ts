import type { CountryOption } from "@/types/countries.type";

interface RateCatalog {
  base: "IDR";
  /** Jumlah mata uang tujuan untuk 1 IDR. */
  rates: Record<string, number>;
  updatedAt: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const COUNTRY_TTL_MS = 60 * 60 * 1000;
const RATE_TTL_MS = 10 * 60 * 1000;

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function envUrl(name: string): string {
  const url = process.env[name];
  if (!url) throw new Error(`${name} belum diisi di .env`);
  return url;
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`API mengembalikan status ${response.status}`);
  }

  return (await response.json()) as T;
}

/** Satu helper cache untuk negara dan kurs: hasil segar dipakai, gagal pakai data lama. */
async function cached<T>(
  key: string,
  ttlMs: number,
  load: () => Promise<T>
): Promise<T> {
  const old = cache.get(key);
  if (old && old.expiresAt > Date.now()) return old.value as T;

  try {
    const value = await load();
    cache.set(key, { value, expiresAt: Date.now() + ttlMs });
    return value;
  } catch (error) {
    if (old) return old.value as T;
    throw error;
  }
}

function flagFromIso2(code: string): string {
  if (!/^[A-Za-z]{2}$/.test(code)) return "🏳️";
  const upper = code.toUpperCase();
  return String.fromCodePoint(
    upper.charCodeAt(0) + 127397,
    upper.charCodeAt(1) + 127397
  );
}

async function loadCountries(): Promise<CountryOption[]> {
  const payload: unknown = await fetchJson<unknown>(
    envUrl("COUNTRIES_API_URL")
  );

  if (
    !isObject(payload) ||
    payload.error !== false ||
    !Array.isArray(payload.data)
  ) {
    throw new Error("Format data negara tidak sesuai");
  }

  return payload.data
    .flatMap((item: unknown): CountryOption[] => {
      if (!isObject(item)) return [];

      const { name, currency, iso2 } = item;
      if (
        typeof name !== "string" ||
        typeof currency !== "string" ||
        typeof iso2 !== "string" ||
        currency.trim() === ""
      ) {
        return [];
      }

      return [
        {
          code: iso2.toUpperCase(),
          name,
          currency: currency.toUpperCase(),
          flag: flagFromIso2(iso2),
        },
      ];
    })
    .sort((left, right) => left.name.localeCompare(right.name));
}

async function loadRates(): Promise<RateCatalog> {
  const payload: unknown = await fetchJson<unknown>(envUrl("RATES_API_URL"));

  if (
    !isObject(payload) ||
    payload.result !== "success" ||
    !isObject(payload.rates) ||
    typeof payload.time_last_update_utc !== "string"
  ) {
    throw new Error("Format data kurs tidak sesuai");
  }

  const rates: Record<string, number> = {};
  for (const [code, value] of Object.entries(payload.rates)) {
    if (typeof value === "number") {
      rates[code.toUpperCase()] = value;
    }
  }

  return { base: "IDR", rates, updatedAt: payload.time_last_update_utc };
}

/** Ambil daftar negara dari URL di .env. */
export function getPublicCountries(): Promise<CountryOption[]> {
  return cached("countries", COUNTRY_TTL_MS, loadCountries);
}

/** Ambil kurs IDR dari URL di .env. */
export function getPublicRates(): Promise<RateCatalog> {
  return cached("rates", RATE_TTL_MS, loadRates);
}
