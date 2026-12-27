import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";

/** The logged-in user from the database, or `null`. Throws when the database cannot be reached. */
export const getCurrentUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});
