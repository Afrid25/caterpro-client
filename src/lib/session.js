import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { getAuth } from "./auth";

/** The logged-in user from the database, or `null`. Throws when the database cannot be reached. */
export const getCurrentUser = cache(async () => {
  // Must come first: it stops a prerender here, so a build never opens the database.
  const requestHeaders = await headers();
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: requestHeaders });
  return session?.user ?? null;
});

/** For the login and register pages. They must still open when the database is down. */
export async function redirectIfLoggedIn(path) {
  const user = await getCurrentUser().catch((error) => {
    // Next.js uses its own errors to stop a render. Only a failed lookup means "not known".
    unstable_rethrow(error);
    console.error(`Session check failed: ${error.name}: ${error.message}`);
    return null;
  });
  if (user) redirect(path);
}
