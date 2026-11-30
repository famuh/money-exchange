import { listPaymentBanks } from "@/lib/mock/db";

export function GET() {
  return Response.json(listPaymentBanks());
}
