"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Ellipsis } from "lucide-react";
import { cn } from "cn";
import { isActivePath } from "@/components/layout/navLinks";
import { SideSheet } from "@/components/shared/SideSheet";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";
import { getDashboardLinks } from "./dashboardLinks";
import { ProfileSummary } from "./ProfileSummary";

const MAX_TABS = 4;
const tabStyles =
  "flex h-full w-full cursor-pointer flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset";

function TabContent({ Icon, label, isActive }) {
  return (
    <>
      <span className={cn("flex h-7 w-14 items-center justify-center rounded-full", isActive && "bg-primary/10")}>
        <Icon aria-hidden="true" className="size-5" />
      </span>
      {label}
    </>
  );
}

function DrawerLinks({ links, pathname, onNavigate }) {
  return (
    <ul className="flex flex-col gap-1">
      {links.map(({ href, label, Icon }) => {
        const isActive = isActivePath(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-12 items-center gap-3 rounded-lg px-3 text-lg outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                isActive && "bg-primary/10 font-semibold text-primary"
              )}
            >
              <Icon aria-hidden="true" className="size-5" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function MoreTab({ user, links, pathname, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  function handleLogout() {
    close();
    onLogout();
  }

  return (
    <SideSheet
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      title="More"
      trigger={
        <Dialog.Trigger className={tabStyles}>
          <TabContent Icon={Ellipsis} label="More" />
        </Dialog.Trigger>
      }
    >
      <nav aria-label="All dashboard pages">
        <DrawerLinks links={links} pathname={pathname} onNavigate={close} />
      </nav>
      {user && (
        <div className="mt-auto grid gap-4 border-t pt-4">
          <ProfileSummary user={user} />
          <Button variant="outline" onClick={handleLogout} className="w-full">
            Logout
          </Button>
        </div>
      )}
    </SideSheet>
  );
}

/** Tab bar for phones: the first links, and More with everything. */
export function DashboardTabs() {
  const { user, logout } = useAccount();
  const pathname = usePathname();
  const links = getDashboardLinks(user);

  return (
    <nav
      aria-label="Dashboard tabs"
      className="fixed inset-x-0 bottom-0 z-40 h-tab-bar border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="flex h-full">
        {links.slice(0, MAX_TABS).map(({ href, label, Icon }) => {
          const isActive = isActivePath(pathname, href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(tabStyles, isActive && "font-semibold text-primary")}
              >
                <TabContent Icon={Icon} label={label} isActive={isActive} />
              </Link>
            </li>
          );
        })}
        <li className="flex-1">
          <MoreTab user={user} links={links} pathname={pathname} onLogout={logout} />
        </li>
      </ul>
    </nav>
  );
}
