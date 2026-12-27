"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, CircleUserRound, House, UtensilsCrossed } from "lucide-react";
import { cn } from "cn";
import { useAccount } from "@/hooks/useAccount";
import { isActivePath } from "./navLinks";

/** A visitor signs in before Bookings and Account. */
function getTabs(user) {
  return [
    { label: "Home", href: "/", Icon: House },
    { label: "Packages", href: "/packages", Icon: UtensilsCrossed },
    {
      label: "Bookings",
      href: user ? `/dashboard/${user.role}/bookings` : "/login",
      Icon: CalendarCheck,
      // Both tabs open /login for a visitor. Only Account is marked there.
      canBeActive: Boolean(user),
    },
    { label: "Account", href: user ? "/dashboard" : "/login", Icon: CircleUserRound },
  ];
}

/** App-like tab bar for phones. */
export function BottomTabs() {
  const { user } = useAccount();
  const pathname = usePathname();

  return (
    <nav
      aria-label="Quick access"
      className="fixed inset-x-0 bottom-0 z-40 h-tab-bar border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-full grid-cols-4">
        {getTabs(user).map(({ label, href, Icon, canBeActive = true }) => {
          const isActive = canBeActive && isActivePath(pathname, href);
          return (
            <li key={label}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group flex h-full flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                  isActive && "font-semibold text-primary"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-14 items-center justify-center rounded-full transition-transform duration-200 group-active:scale-90 motion-reduce:transition-none",
                    isActive && "bg-primary/10"
                  )}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
