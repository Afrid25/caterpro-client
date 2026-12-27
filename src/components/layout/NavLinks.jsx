"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import { isActivePath, navLinks } from "./navLinks";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1">
      {navLinks.map(({ href, label }) => {
        const isActive = isActivePath(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex h-11 items-center rounded-lg px-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 motion-reduce:after:transition-none",
                "hover:after:scale-x-100",
                isActive && "font-semibold text-primary after:scale-x-100"
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
