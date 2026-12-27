import "server-only";
import { connection } from "next/server";
import { ApiError, createServiceError, getApiUrl, readResponse } from "./apiError";

const TIMEOUT_MS = 8000;

/** Only plain values, so the result can be passed to a client component. */
function toPlainError(error) {
  const { message, status, code } = error instanceof ApiError ? error : createServiceError();
  return { message, status, code };
}

/**
 * Public API calls from server components. Use it inside `<Suspense>`.
 * It never throws for a failed call: the result is `{ data, meta, error }`, like `useApi`.
 */
export async function serverGet(path) {
  // Wait for a real request, so the build never needs Express.
  await connection();
  try {
    const response = await fetch(getApiUrl(path), { signal: AbortSignal.timeout(TIMEOUT_MS) });
    return { ...(await readResponse(response)), error: null };
  } catch (error) {
    return { data: null, meta: null, error: toPlainError(error) };
  }
}
