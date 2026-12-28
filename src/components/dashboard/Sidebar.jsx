"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Skeleton } from "@/components/shared/Skeletons";
import { useAccount } from "@/hooks/useAccount";
import { getDashboardGroups, getQuickAction } from "./dashboardLinks";
import { usePendingCount } from "./PendingList";
import { ProfileSummary } from "./ProfileSummary";
import { SidebarAction, SidebarLink, SidebarToggle } from "./SidebarItem";

/** The empty floating panel. It also stands in while the sidebar loads. */
export function SidebarFrame({ children }) {
  return (
    <aside className="relative z-41 hidden md:block">
      <div className="sticky top-0 h-dvh py-3 pl-3">
        <div className="sidebar-panel flex h-full flex-col overflow-hidden rounded-[1rem]">{children}</div>
      </div>
    </aside>
  );
}

/** While only icons show, a thin line of the same height takes the place of the heading. */
function GroupHeading({ id, title }) {
  return (
    <p id={id} className="relative flex h-9 short-desktop:h-7 items-end px-3 pb-1.5 short-desktop:pb-1 text-xs font-semibold text-muted-foreground icon-only:items-center icon-only:p-0">
      <span className="icon-only:sr-only">{title}</span>
      <span aria-hidden="true" className="hidden h-px flex-1 bg-sidebar-border icon-only:block" />
    </p>
  );
}

function SidebarGroup({ title, links, pending }) {
  const headingId = title && `sidebar-${title.toLowerCase()}`;
  return (
    <>
      {title && <GroupHeading id={headingId} title={title} />}
      <ul aria-labelledby={headingId} className="flex flex-col gap-0.5">
        {links.map((link) => (
          <li key={link.href} className="relative">
            <SidebarLink {...link} count={link.href === pending.href ? pending.count : 0} />
          </li>
        ))}
      </ul>
    </>
  );
}

/** Icons on tablets. On desktop also the text, until the user collapses it. Phones use `DashboardTabs`. */
export function Sidebar() {
  const { user, isLoading } = useAccount();
  const pending = usePendingCount();
  const quickAction = getQuickAction(user);

  return (
    <SidebarFrame>
      <Tooltip.Provider delay={200}>
        <div className="flex h-18 shrink-0 items-center justify-between px-3 pt-2 max-lg:hidden short-desktop:h-16 short-desktop:pt-1">
          <Logo isOnDark className="ml-1 icon-only:hidden" />
          <SidebarToggle />
        </div>
        {quickAction && (
          <div className="shrink-0 px-3 pt-1 pb-1 max-lg:pt-3">
            <SidebarAction {...quickAction} />
          </div>
        )}
        <nav aria-label="Dashboard" className="sidebar-scroll min-h-0 flex-1 p-3 short-desktop:py-2">
          {isLoading ? (
            <Skeleton className="h-11" />
          ) : (
            getDashboardGroups(user).map((group) => (
              <SidebarGroup key={group.title ?? "main"} {...group} pending={pending} />
            ))
          )}
        </nav>
        <div className="relative shrink-0 px-3 py-2">
          <SidebarLink href="/" label="Back to site" Icon={ArrowLeft} />
        </div>
        {user && (
          <div className="shrink-0 border-t border-sidebar-border px-3.5 py-3 short-desktop:py-2">
            <ProfileSummary user={user} textClassName="icon-only:sr-only" />
          </div>
        )}
      </Tooltip.Provider>
    </SidebarFrame>
  );
}
