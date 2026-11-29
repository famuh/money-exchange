import { ApiError, type ApiErrorPayload } from "@/types/api.types";

function isApiErrorPayload(value: unknown): value is ApiErrorPayload {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<ApiErrorPayload>;
  return candidate.error === true && typeof candidate.description === "string";
}

/** Typed boundary for every Route Handler call. */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      isApiErrorPayload(payload)
        ? payload.description
        : `Request failed with status ${response.status}`,
      response.status
    );
  }

  return payload as T;
}

export function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong";
}
