"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** A layout on the server does not know the full address, so the browser adds it to the notice. */
export function WrongRoleRedirect({ children }) {
  const router = useRouter();

  useEffect(() => {
    const { pathname, search } = window.location;
    router.replace(`/unauthorized?from=${encodeURIComponent(`${pathname}${search}`)}`);
  }, [router]);

  return children;
}
