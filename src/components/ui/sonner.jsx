"use client";

import { Toaster as Sonner } from "sonner";

/** Sits above the bottom tab bar on phones. Use `toast` from "sonner" to show a message. */
export function Toaster() {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      mobileOffset={{ bottom: "calc(5rem + env(safe-area-inset-bottom))" }}
      style={{
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)",
        "--border-radius": "var(--radius)",
        fontFamily: "inherit",
      }}
    />
  );
}
