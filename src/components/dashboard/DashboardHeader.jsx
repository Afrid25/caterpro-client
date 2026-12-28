"use client";

import { usePathname } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { NavAccount } from "@/components/layout/NavAccount";
import { isActivePath } from "@/components/layout/navLinks";
import { useAccount } from "@/hooks/useAccount";
import { getDashboardLinks } from "./dashboardLinks";
import { NotificationBell } from "./NotificationBell";

/** A bar on phones, a floating card from tablet up. It has the name of the open section, the notifications and the profile menu. Each page has its own `h1`. */
export function DashboardHeader() {
  const pathname = usePathname();
  const { user } = useAccount();
  const section = getDashboardLinks(user).find(({ href }) => isActivePath(pathname, href));

  return (
    <header className="sticky top-0 z-40 bg-card pt-[env(safe-area-inset-top)] md:bg-page md:px-6 md:pt-3 lg:px-8">
      <div className="flex h-16 items-center gap-3 border-b bg-card px-4 md:rounded-xl md:border md:px-5 md:shadow-card">
        <Logo className="hidden max-md:inline-flex icon-only:inline-flex" />
        <p className="min-w-0 flex-1 truncate font-heading text-xl font-bold icon-only:border-l icon-only:pl-4">
          {section?.label ?? "Dashboard"}
        </p>
        <NotificationBell />
        <NavAccount />
      </div>
    </header>
  );
}
