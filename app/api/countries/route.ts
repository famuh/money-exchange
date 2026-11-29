import type { NextRequest } from "next/server";
import { getPublicCountries, getPublicRates } from "@/lib/external/public-apis";
import { upstreamErrorResponse } from "@/lib/external/route-error";
import type { CountryOption } from "@/types/countries.type";

export async function GET(request: NextRequest) {
  void request.headers.get("accept");

  try {
    const [countries, catalog] = await Promise.all([
      getPublicCountries(),
      getPublicRates(),
    ]);

    const available = new Set(Object.keys(catalog.rates));
    const options: CountryOption[] = countries.filter((country) =>
      available.has(country.currency)
    );

    return Response.json(options);
  } catch (error) {
    return upstreamErrorResponse("Country catalog", error);
  }
}
