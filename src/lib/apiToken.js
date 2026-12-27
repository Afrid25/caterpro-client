import { createServiceError } from "./apiError";
import { authClient } from "./authClient";

const MIN_SECONDS_LEFT = 60;

// Memory only. A reload or a new tab asks for a new token.
let saved = null;
let pending = null;

function readExpiry(token) {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(payload)).exp;
}

function isFresh(entry) {
  return Boolean(entry) && entry.expiresAt - Date.now() / 1000 >= MIN_SECONDS_LEFT;
}

async function requestToken() {
  const { data, error } = await authClient.token().catch(() => {
    throw createServiceError();
  });
  if (error?.status === 401) return null;
  if (!data?.token) throw createServiceError(error?.status);
  return { token: data.token, expiresAt: readExpiry(data.token) };
}

/** A valid token, or `null` when nobody is logged in. Parallel calls share one request. */
export async function getApiToken() {
  if (isFresh(saved)) return saved.token;

  if (!pending) {
    const request = requestToken();
    pending = request;
    const finish = (entry) => {
      // After a logout or login, `pending` is no longer this request, so its token is dropped.
      if (pending !== request) return;
      pending = null;
      saved = entry;
    };
    request.then(finish, () => finish(null));
  }

  const entry = await pending;
  return entry?.token ?? null;
}

/** Call at login and logout, so the next user never sends this user's token. */
export function clearApiToken() {
  saved = null;
  pending = null;
}

/** Drops a token that Express refused, but keeps a newer one that a parallel call already got. */
export function dropApiToken(token) {
  if (saved?.token === token) saved = null;
}
