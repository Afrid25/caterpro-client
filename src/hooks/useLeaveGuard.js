"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function findPageLink(event) {
  const isPlainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  const link = isPlainClick ? event.target.closest?.("a[href]") : null;
  if (!link || link.target === "_blank" || link.origin !== window.location.origin) return null;
  // A link to a part of this page, such as "Skip to content".
  return link.pathname === window.location.pathname && link.hash ? null : link;
}

/**
 * While `isActive`, a click on a link gives `leaveTo` instead of opening it, and closing the tab
 * makes the browser ask. Next.js cannot stop the Back button, so that one is not covered.
 */
export function useLeaveGuard(isActive) {
  const router = useRouter();
  const [leaveTo, setLeaveTo] = useState(null);

  useEffect(() => {
    if (!isActive) return undefined;

    function handleClick(event) {
      const link = findPageLink(event);
      if (!link) return;
      event.preventDefault();
      event.stopPropagation();
      setLeaveTo(`${link.pathname}${link.search}`);
    }
    const handleUnload = (event) => event.preventDefault();

    // The capture phase runs before the click handler of the link itself.
    document.addEventListener("click", handleClick, true);
    window.addEventListener("beforeunload", handleUnload);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [isActive]);

  return { leaveTo, stay: () => setLeaveTo(null), leave: () => router.push(leaveTo) };
}
