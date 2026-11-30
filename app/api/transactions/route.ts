import type { NextRequest } from "next/server";
import { createTransaction, listTransactions } from "@/lib/mock/db";
import type { CreateTransferInput } from "@/types/transaction.types";

export function GET(request: NextRequest) {
  // Membaca header membuat handler ini dynamic saat cacheComponents aktif.
  void request.headers.get("accept");
  return Response.json(listTransactions());
}

export async function POST(request: Request) {
  let body: CreateTransferInput;

  try {
    body = (await request.json()) as CreateTransferInput;
  } catch {
    return Response.json(
      { error: true, description: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (!body?.draft?.recipient) {
    return Response.json(
      { error: true, description: "Recipient is required" },
      { status: 400 }
    );
  }

  return Response.json(createTransaction(body), { status: 201 });
}
