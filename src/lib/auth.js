import "server-only";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { connectMongo, mongoClient } from "./mongo";
import { signUpSchema } from "./schemas/auth";

// BetterAuth checks only the length of a password. A request can also skip the form.
const checkSignUp = createAuthMiddleware(async (ctx) => {
  if (ctx.path !== "/sign-up/email") return;

  const result = signUpSchema.safeParse(ctx.body);
  if (!result.success) {
    throw new APIError("BAD_REQUEST", { code: "VALIDATION_ERROR", message: result.error.issues[0].message });
  }
  // Photos come only from our own upload, after the account exists.
  if (ctx.body.image) {
    throw new APIError("BAD_REQUEST", { code: "VALIDATION_ERROR", message: "Add a photo after registering." });
  }
});

/**
 * Only the origin. It becomes the issuer and audience of every token, and Express
 * compares them exactly, so a slash at the end must not get in.
 */
function readSiteOrigin() {
  const url = process.env.BETTER_AUTH_URL?.trim() ?? "";
  if (!/^https?:\/\//.test(url) || !URL.canParse(url)) {
    throw new Error("BETTER_AUTH_URL is missing or is not a full address that starts with http:// or https://");
  }
  return new URL(url).origin;
}

// Per visitor address. Counted in the database, because every Vercel function has its own memory.
const rateLimit = {
  storage: "database",
  customRules: {
    "/sign-in/email": { window: 60, max: 10 },
    "/sign-in/social": { window: 60, max: 10 },
    "/sign-up/email": { window: 60, max: 5 },
    // Every page asks for these. They need a valid cookie and hold no secret to guess.
    "/get-session": false,
    "/token": false,
    "/jwks": false,
  },
};

// Read at load, so a wrong address stops the build and not a visitor.
const siteOrigin = readSiteOrigin();

function createAuth() {
  return betterAuth({
    // An https address also makes BetterAuth mark its cookies as Secure.
    baseURL: siteOrigin,
    secret: process.env.BETTER_AUTH_SECRET,
    database: mongodbAdapter(mongoClient.db(), { client: mongoClient }),
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        prompt: "select_account",
      },
    },
    user: {
      additionalFields: {
        // `input: false` means no request can set these. Only the server changes them.
        role: { type: "string", defaultValue: "customer", input: false },
        isActive: { type: "boolean", defaultValue: true, input: false },
        phone: { type: "string", required: false },
        address: { type: "string", required: false, input: false },
      },
    },
    // Profile changes go through Express, which validates them.
    disabledPaths: ["/update-user"],
    hooks: { before: checkSignUp },
    rateLimit,
    onAPIError: { errorURL: "/login" },
    plugins: [
      // No role in the token. Express reads the current role from the database.
      jwt({ jwt: { definePayload: ({ user }) => ({ email: user.email }) } }),
      // Must stay last.
      nextCookies(),
    ],
  });
}

let auth = null;

/**
 * BetterAuth with a connected database. Creating it starts the index builds, and a build that
 * finds a closed connection is not tried again, so the connection must come first.
 */
export async function getAuth() {
  await connectMongo();
  auth ??= createAuth();
  return auth;
}
