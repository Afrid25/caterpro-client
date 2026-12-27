"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange) {
  const viewport = window.visualViewport;
  viewport?.addEventListener("resize", onChange);
  return () => viewport?.removeEventListener("resize", onChange);
}

/** The height above the phone keyboard. A fixed sheet does not shrink for the keyboard by itself. */
export function useKeyboardSafeHeight() {
  const height = useSyncExternalStore(
    subscribe,
    () => Math.round(window.visualViewport?.height ?? window.innerHeight),
    () => null
  );
  return height ? `${height}px` : "100dvh";
}
