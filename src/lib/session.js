import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { auth } from "./auth";

/** The logged-in user from the database, or `null`. Throws when the database cannot be reached. */
export const getCurrentUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

/** For the login and register pages. They must still open when the database is down. */
export async function redirectIfLoggedIn(path) {
  const user = await getCurrentUser().catch((error) => {
    // Next.js uses its own errors to stop a render. Only a failed lookup means "not known".
    unstable_rethrow(error);
    console.error("Session check failed", error);
    return null;
  });
  if (user) redirect(path);
}
