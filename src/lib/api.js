import { createServiceError, createSessionError, getApiUrl, readResponse } from "./apiError";
import { dropApiToken, getApiToken } from "./apiToken";

/** Plain objects are sent as JSON. A file is sent as it is, with its own type. */
function getBodyOptions(body) {
  if (body === undefined) return { headers: {} };
  if (body instanceof Blob) return { body, headers: { "Content-Type": body.type } };
  return { body: JSON.stringify(body), headers: { "Content-Type": "application/json" } };
}

async function send(path, { method = "GET", body, signal }, token) {
  const { headers, ...bodyOptions } = getBodyOptions(body);
  const url = getApiUrl(path);
  try {
    return await fetch(url, {
      method,
      signal,
      ...bodyOptions,
      headers: { ...headers, Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw createServiceError();
  }
}

async function getRequiredToken() {
  const token = await getApiToken();
  if (!token) throw createSessionError();
  return token;
}

/**
 * Private API calls from client components. Gives `{ data, meta }` or throws an ApiError.
 * A 401 is retried once with a new token. No failure here logs the user out.
 */
export async function apiFetch(path, options = {}) {
  const token = await getRequiredToken();
  const response = await send(path, options, token);
  if (response.status !== 401) return readResponse(response);

  dropApiToken(token);
  const retried = await send(path, options, await getRequiredToken());
  if (retried.status === 401) throw createSessionError();
  return readResponse(retried);
}
