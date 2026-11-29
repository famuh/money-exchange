import type { ApiErrorPayload } from "@/types/api.types";

/** Public-API failures use the same error envelope as the other route handlers. */
export function upstreamErrorResponse(label: string, error: unknown): Response {
  const description =
    error instanceof Error ? error.message : "upstream API unavailable";
  const payload: ApiErrorPayload = {
    error: true,
    description: `${label}: ${description}`,
  };

  return Response.json(payload, { status: 502 });
}
