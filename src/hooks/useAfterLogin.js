"use client";

import { useRouter } from "next/navigation";
import { clearApiToken } from "@/lib/apiToken";

/** Run after a login or sign-up. Drops the last user's token, then opens the next page. */
export function useAfterLogin(returnTo) {
  const router = useRouter();

  return function openNextPage() {
    clearApiToken();
    router.replace(returnTo);
    router.refresh();
  };
}
