"use server";

import { updateTag } from "next/cache";
import { getCurrentUser } from "@/lib/session";
import { SETTINGS_TAG } from "@/lib/siteSettings";

/** Makes the public pages load the saved settings on the next visit. */
export async function refreshSiteSettings() {
  const user = await getCurrentUser();
  if (user?.role !== "admin" || !user.isActive) return;
  updateTag(SETTINGS_TAG);
}
