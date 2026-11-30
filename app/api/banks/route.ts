import type { NextRequest } from "next/server";
import { listBanks } from "@/lib/mock/db";
import type { BankOption } from "@/types/bank.types";

export function GET(request: NextRequest) {
  const rawType = request.nextUrl.searchParams.get("type");

  if (rawType && rawType !== "bank" && rawType !== "ewallet") {
    return Response.json(
      { error: true, description: "type must be bank or ewallet" },
      { status: 400 }
    );
  }

  const type: BankOption["type"] | undefined =
    rawType === "bank" || rawType === "ewallet" ? rawType : undefined;

  return Response.json(listBanks(type));
}
