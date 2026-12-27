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

/** A 401 is retried once with a new token. No failure here logs the user out. */
async function sendWithToken(path, options) {
  const token = await getRequiredToken();
  const response = await send(path, options, token);
  if (response.status !== 401) return response;

  dropApiToken(token);
  const retried = await send(path, options, await getRequiredToken());
  if (retried.status === 401) throw createSessionError();
  return retried;
}

/** Private API calls from client components. Gives `{ data, meta }` or throws an ApiError. */
export async function apiFetch(path, options = {}) {
  return readResponse(await sendWithToken(path, options));
}

/** A private file as a Blob, or an ApiError. A link cannot send the token, so it is loaded first. */
export async function apiDownload(path) {
  const response = await sendWithToken(path, {});
  if (!response.ok) await readResponse(response);
  return response.blob().catch(() => {
    throw createServiceError();
  });
}
