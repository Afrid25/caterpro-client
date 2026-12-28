"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "@base-ui/react/tooltip";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "cn";
import { isActivePath } from "@/components/layout/navLinks";
import { useSidebarCollapsed } from "@/hooks/useSidebarCollapsed";

/** One row of the sidebar. The icon never moves, so the row is the same with and without its text. */
export const sidebarRowStyles =
  "flex h-11 short-desktop:h-9 w-full min-w-11 cursor-pointer items-center gap-3 rounded-lg px-3 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring motion-reduce:transition-none";

/** Shows `label` next to the trigger while the sidebar shows only icons. */
export function SidebarTooltip({ label, children, ...triggerProps }) {
  const [isCollapsed] = useSidebarCollapsed();

  return (
    <Tooltip.Root>
      <Tooltip.Trigger {...triggerProps}>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="right" sideOffset={16} className={cn("z-50", !isCollapsed && "lg:hidden")}>
          <Tooltip.Popup className="rounded-md bg-foreground px-2.5 py-1.5 text-sm font-medium text-background shadow-lg">
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

/** Desktop only. Tablets always show icons. */
export function SidebarToggle() {
  const [isCollapsed, toggle] = useSidebarCollapsed();
  const label = isCollapsed ? "Expand sidebar" : "Collapse sidebar";
  const Icon = isCollapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <SidebarTooltip
      label={label}
      aria-label={label}
      onClick={toggle}
      className={cn(sidebarRowStyles, "w-11 shrink-0 justify-center px-0 text-muted-foreground")}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" />
    </SidebarTooltip>
  );
}

const MAX_SHOWN_COUNT = 99;

/** At the end of the row, or on the corner of the icon while only icons show. */
function CountBadge({ count, isActive }) {
  return (
    <span
      className={cn(
        "ml-auto flex h-5.5 min-w-5.5 shrink-0 items-center justify-center rounded-full bg-sidebar-primary px-1.5 text-xs font-semibold text-sidebar-primary-foreground tabular-nums icon-only:absolute icon-only:top-0.5 icon-only:right-0 icon-only:h-4.5 icon-only:min-w-4.5 icon-only:px-1 icon-only:text-[0.6875rem]",
        isActive && "bg-white text-primary"
      )}
    >
      {count > MAX_SHOWN_COUNT ? `${MAX_SHOWN_COUNT}+` : count}
      <span className="sr-only"> pending</span>
    </span>
  );
}

/** The main button of a role. White, so the only red row is the open page. */
export function SidebarAction({ href, label, Icon }) {
  return (
    <SidebarTooltip
      label={label}
      render={<Link href={href} />}
      className={cn(
        sidebarRowStyles,
        "bg-white font-semibold text-foreground shadow-lg hover:bg-muted hover:text-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
      )}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" />
      <span className="truncate icon-only:sr-only">{label}</span>
    </SidebarTooltip>
  );
}

/** `count` is hidden while it is 0. */
export function SidebarLink({ href, label, Icon, count = 0 }) {
  const isActive = isActivePath(usePathname(), href);

  return (
    <SidebarTooltip
      label={count > 0 ? `${label}, ${count} pending` : label}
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
      {count > 0 && <CountBadge count={count} isActive={isActive} />}
    </SidebarTooltip>
  );
}
