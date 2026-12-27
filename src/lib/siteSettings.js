import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { getApiUrl, readResponse } from "./apiError";

export const SETTINGS_TAG = "site-settings";
const TIMEOUT_MS = 3000;

/** Throws when the call fails. A thrown error is never cached, so only a real answer is kept. */
async function loadSavedSettings() {
  "use cache";
  cacheTag(SETTINGS_TAG);
  // Saving clears the tag at once. This refresh is for when that failed.
  cacheLife({ stale: 60, revalidate: 30 });
  const response = await fetch(getApiUrl("/settings"), { signal: AbortSignal.timeout(TIMEOUT_MS) });
  const { data } = await readResponse(response);
  return data;
}

/**
 * The saved contact details and site text, or the values of `src/config/site.js` when the call fails.
 * Show them with `<SiteSettings>`, so a visitor never waits for Express.
 */
export async function getSiteSettings() {
  // Wait for a real request, so no defaults are built into a page. The host never refreshes a fully
  // static 404 page.
  await connection();
  try {
    // A field that was never saved is missing in the answer, and keeps its default.
    return { ...siteConfig.settings, ...(await loadSavedSettings()) };
  } catch (error) {
    console.error("Site settings could not be loaded, the defaults are shown.", error.message);
    return siteConfig.settings;
  }
}
