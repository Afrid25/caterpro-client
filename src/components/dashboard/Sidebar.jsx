"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip } from "@base-ui/react/tooltip";
import { cn } from "cn";
import { Logo } from "@/components/layout/Logo";
import { isActivePath } from "@/components/layout/navLinks";
import { Skeleton } from "@/components/shared/Skeletons";
import { useAccount } from "@/hooks/useAccount";
import { getDashboardLinks } from "./dashboardLinks";
import { ProfileSummary } from "./ProfileSummary";

// On tablets the text is only for screen readers, and the tooltip shows it.
const TABLET_HIDDEN = "max-lg:sr-only";

function SidebarLink({ href, label, Icon }) {
  const isActive = isActivePath(usePathname(), href);
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        render={<Link href={href} />}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex h-11 items-center gap-3 rounded-lg px-3 outline-none hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-ring/50 max-lg:w-11 max-lg:justify-center max-lg:px-0",
          isActive && "bg-primary/10 font-semibold text-primary hover:bg-primary/10"
        )}
      >
        <Icon aria-hidden="true" className="size-5 shrink-0" />
        <span className={TABLET_HIDDEN}>{label}</span>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="right" sideOffset={8} className="z-50 lg:hidden">
          <Tooltip.Popup className="rounded-md bg-foreground px-2.5 py-1.5 text-sm font-medium text-background">
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

/** Icons on tablets, icons with text on desktop. Phones use `DashboardTabs`. */
export function Sidebar() {
  const { user, isLoading } = useAccount();

  return (
    <aside className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
      <div className="sticky top-0 flex h-dvh flex-col overflow-y-auto">
        <div className="flex h-16 shrink-0 items-center border-b px-5 max-lg:hidden">
          <Logo />
        </div>
        <nav aria-label="Dashboard" className="flex-1 p-3.5">
          {isLoading ? (
            <Skeleton className="h-11" />
          ) : (
            <Tooltip.Provider delay={200}>
              <ul className="flex flex-col gap-1">
                {getDashboardLinks(user).map((link) => (
                  <li key={link.href}>
                    <SidebarLink {...link} />
                  </li>
                ))}
              </ul>
            </Tooltip.Provider>
          )}
        </nav>
        {user && (
          <div className="border-t p-4">
            <ProfileSummary user={user} textClassName={TABLET_HIDDEN} />
          </div>
        )}
      </div>
    </aside>
  );
}
