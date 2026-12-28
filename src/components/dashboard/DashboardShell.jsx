"use client";

import { cn } from "cn";
import { COLLAPSED, SIDEBAR_KEY, useSidebarCollapsed } from "@/hooks/useSidebarCollapsed";

// Runs while the browser reads the HTML, so a collapsed sidebar is narrow from the first paint.
const RESTORE_SCRIPT = `try{if(localStorage.getItem("${SIDEBAR_KEY}")==="${COLLAPSED}")document.currentScript.parentElement.dataset.sidebar="${COLLAPSED}"}catch{}`;

/** The columns of the dashboard. `data-sidebar` drives the `icon-only` styles in globals.css. */
export function DashboardShell({ children }) {
  const [isCollapsed, , wasToggled] = useSidebarCollapsed();

  return (
    <div
      data-sidebar={isCollapsed ? COLLAPSED : "expanded"}
      // The script below may change the attribute before React starts.
      suppressHydrationWarning
      className={cn(
        "dashboard-page flex flex-1 flex-col pb-tab-bar md:grid md:grid-cols-[5rem_minmax(0,1fr)] md:pb-0 lg:grid-cols-[17rem_minmax(0,1fr)] lg:data-[sidebar=collapsed]:grid-cols-[5rem_minmax(0,1fr)]",
        wasToggled && "motion-safe:transition-[grid-template-columns] motion-safe:duration-200 motion-safe:ease-out"
      )}
    >
      <script
        // Only the HTML from the server may run it. In the browser React would warn about it.
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: RESTORE_SCRIPT }}
      />
      {children}
    </div>
  );
}
