import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { getSiteSettings } from "@/lib/siteSettings";

async function SavedSettings({ View }) {
  return <View settings={await getSiteSettings()} />;
}

/** Shows `View` with the default settings at once, and with the saved ones when they arrive. */
export function SiteSettings({ View }) {
  return (
    <Suspense fallback={<View settings={siteConfig.settings} />}>
      <SavedSettings View={View} />
    </Suspense>
  );
}
