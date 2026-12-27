import "server-only";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { mongoClient } from "./mongo";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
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
  onAPIError: { errorURL: "/login" },
  plugins: [
    // No role in the token. Express reads the current role from the database.
    jwt({ jwt: { definePayload: ({ user }) => ({ email: user.email }) } }),
    // Must stay last.
    nextCookies(),
  ],
});
