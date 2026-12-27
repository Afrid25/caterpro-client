"use client";

import { usePathname } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { NavAccount } from "@/components/layout/NavAccount";
import { isActivePath } from "@/components/layout/navLinks";
import { useAccount } from "@/hooks/useAccount";
import { getDashboardLinks } from "./dashboardLinks";
import { NotificationBell } from "./NotificationBell";

/** The name of the open section, the notifications and the profile menu. Each page has its own `h1`. */
export function DashboardHeader() {
  const pathname = usePathname();
  const { user } = useAccount();
  const section = getDashboardLinks(user).find(({ href }) => isActivePath(pathname, href));

  return (
    <header className="sticky top-0 z-40 border-b bg-background pt-[env(safe-area-inset-top)]">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6 lg:px-8">
        <Logo className="lg:hidden" />
        <p className="min-w-0 flex-1 truncate font-heading text-xl font-bold max-lg:border-l max-lg:pl-4">
          {section?.label ?? "Dashboard"}
        </p>
        <NotificationBell />
        <NavAccount />
      </div>
    </header>
  );
}
