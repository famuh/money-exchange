import type { NextRequest } from "next/server";
import { getPublicRates } from "@/lib/external/public-apis";
import { upstreamErrorResponse } from "@/lib/external/route-error";
import type { ApiErrorPayload } from "@/types/api.types";
import type { ExchangeRate } from "@/types/fxrate.type";

function badRequest(description: string): Response {
  const payload: ApiErrorPayload = { error: true, description };
  return Response.json(payload, { status: 400 });
}

export async function GET(request: NextRequest) {
  const currency = request.nextUrl.searchParams.get("currency")?.toUpperCase();

  if (!currency) {
    return badRequest("currency is required");
  }

  try {
    const catalog = await getPublicRates();
    const rate = catalog.rates[currency];

    if (!Number.isFinite(rate)) {
      const payload: ApiErrorPayload = {
        error: true,
        description: `No rate for ${currency}`,
      };
      return Response.json(payload, { status: 404 });
    }

    const payload: ExchangeRate = {
      currency,
      rate,
      updatedAt: catalog.updatedAt,
    };
    return Response.json(payload);
  } catch (error) {
    return upstreamErrorResponse("Exchange rate", error);
  }
}
