import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

/** Talks to BetterAuth on this site's own `/api/auth` routes. */
export const authClient = createAuthClient({ plugins: [jwtClient()] });
