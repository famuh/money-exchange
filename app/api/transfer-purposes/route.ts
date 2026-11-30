import { listTransferPurposes } from "@/lib/mock/db";

export function GET() {
  return Response.json(listTransferPurposes());
}
