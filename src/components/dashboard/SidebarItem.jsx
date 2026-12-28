"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "@base-ui/react/tooltip";
import { cn } from "cn";
import { isActivePath } from "@/components/layout/navLinks";

/** One row of the sidebar. The icon never moves, so the row is the same with and without its text. */
export const sidebarRowStyles =
  "flex h-11 w-full min-w-11 cursor-pointer items-center gap-3 rounded-lg px-3 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring motion-reduce:transition-none";

/** Shows `label` next to the trigger while the sidebar shows only icons. */
export function SidebarTooltip({ label, children, ...triggerProps }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger {...triggerProps}>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="right" sideOffset={16} className="z-50 lg:hidden">
          <Tooltip.Popup className="rounded-md bg-foreground px-2.5 py-1.5 text-sm font-medium text-background shadow-lg">
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export function SidebarLink({ href, label, Icon }) {
  const isActive = isActivePath(usePathname(), href);

  return (
    <SidebarTooltip
      label={label}
      render={<Link href={href} />}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        sidebarRowStyles,
        isActive &&
          "bg-sidebar-primary font-semibold text-sidebar-primary-foreground shadow-active hover:bg-sidebar-primary hover:text-sidebar-primary-foreground"
      )}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" />
      <span className="truncate icon-only:sr-only">{label}</span>
    </SidebarTooltip>
  );
}
