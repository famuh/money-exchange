import { rateTransaction } from "@/lib/mock/db";
import type { RateTransferInput } from "@/types/transaction.types";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const { id } = await params;

  const body = (await request.json().catch(() => null)) as {
    rating?: number;
  } | null;

  if (!body || typeof body.rating !== "number") {
    return Response.json(
      { error: true, description: "rating must be a number" },
      { status: 400 }
    );
  }

  const input: RateTransferInput = { id, rating: body.rating };
  const updated = rateTransaction(input);

  if (!updated) {
    return Response.json(
      { error: true, description: "Transaction not found" },
      { status: 404 }
    );
  }

  return Response.json(updated);
}
