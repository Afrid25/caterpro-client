"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { Logo } from "@/components/layout/Logo";
import { Skeleton } from "@/components/shared/Skeletons";
import { useAccount } from "@/hooks/useAccount";
import { getDashboardLinks } from "./dashboardLinks";
import { ProfileSummary } from "./ProfileSummary";
import { SidebarLink } from "./SidebarItem";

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

/** Icons on tablets, icons with text on desktop. Phones use `DashboardTabs`. */
export function Sidebar() {
  const { user, isLoading } = useAccount();

  return (
    <SidebarFrame>
      <Tooltip.Provider delay={200}>
        <div className="flex h-18 shrink-0 items-center px-4 pt-2 icon-only:hidden">
          <Logo isOnDark />
        </div>
        <nav aria-label="Dashboard" className="sidebar-scroll min-h-0 flex-1 p-3">
          {isLoading ? (
            <Skeleton className="h-11" />
          ) : (
            <ul className="flex flex-col gap-1">
              {getDashboardLinks(user).map((link) => (
                <li key={link.href} className="relative">
                  <SidebarLink {...link} />
                </li>
              ))}
            </ul>
          )}
        </nav>
        {user && (
          <div className="shrink-0 border-t border-sidebar-border px-3.5 py-3">
            <ProfileSummary user={user} textClassName="icon-only:sr-only" />
          </div>
        )}
      </Tooltip.Provider>
    </SidebarFrame>
  );
}
