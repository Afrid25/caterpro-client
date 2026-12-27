import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { siteConfig } from "@/config/site";
import { getApiUrl, readResponse } from "./apiError";

export const SETTINGS_TAG = "site-settings";
const TIMEOUT_MS = 3000;

/**
 * The saved contact details and site text. Pages are built with them, so a visitor never waits for
 * Express. When the call fails, the result is the values of `src/config/site.js`.
 */
export async function getSiteSettings() {
  "use cache";
  cacheTag(SETTINGS_TAG);
  // Saving clears the tag at once. This refresh is for when that failed, or the API was down.
  cacheLife({ stale: 60, revalidate: 30 });
  try {
    const response = await fetch(getApiUrl("/settings"), { signal: AbortSignal.timeout(TIMEOUT_MS) });
    const { data } = await readResponse(response);
    // A field that was never saved is missing in the answer, and keeps its default.
    return { ...siteConfig.settings, ...data };
  } catch (error) {
    console.error("Site settings could not be loaded, the defaults are shown.", error.message);
    return siteConfig.settings;
  }
}
