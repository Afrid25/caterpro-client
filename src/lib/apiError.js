const FRIENDLY_MESSAGE = "We could not reach CaterPro. Check your connection and try again.";

/** The one error type that pages see. `message` is always safe to show. */
export class ApiError extends Error {
  constructor({ message, status = 0, code = "NETWORK_ERROR", fields = {}, isSessionExpired = false }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.isSessionExpired = isSessionExpired;
  }
}

export function createServiceError(status = 0) {
  return new ApiError({
    message: status ? "Something went wrong on our side. Please try again." : FRIENDLY_MESSAGE,
    status,
    code: status ? "SERVICE_UNAVAILABLE" : "NETWORK_ERROR",
  });
}

export function createSessionError() {
  return new ApiError({
    message: "Your session has ended. Please log in again.",
    status: 401,
    code: "SESSION_EXPIRED",
    isSessionExpired: true,
  });
}

export function getApiUrl(path) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    console.error("NEXT_PUBLIC_API_URL is missing. API calls cannot be made.");
    throw createServiceError();
  }
  // `path` starts with a slash, so one at the end of the address is dropped.
  return `${baseUrl.trim().replace(/\/+$/, "")}${path}`;
}

/** Turns an Express answer into `{ data, meta }`, or throws an ApiError. */
export async function readResponse(response) {
  const body = await response.json().catch(() => null);
  if (response.ok && body?.success) return { data: body.data, meta: body.meta ?? null };
  // No error object means the answer did not come from our API code.
  if (!body?.error?.message) throw createServiceError(response.status);

  const { message, code, fields } = body.error;
  throw new ApiError({ message, status: response.status, code, fields: fields ?? {} });
}
