import { listVouchers } from "@/lib/mock/db";

export function GET() {
  return Response.json(listVouchers());
}
