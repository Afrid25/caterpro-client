"use client";

import Link from "next/link";
import { Menu } from "@base-ui/react/menu";
import { LayoutDashboard, LogOut } from "lucide-react";
import { UserAvatar } from "./UserAvatar";

const itemClass =
  "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-md px-3 outline-none select-none data-highlighted:bg-accent [&_svg]:size-4 [&_svg]:text-muted-foreground";

/** @param {{ user: { name: string, image?: string }, onLogout: () => void }} props */
export function UserMenu({ user, onLogout }) {
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Account menu for ${user.name}`}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <UserAvatar user={user} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-50 outline-none">
          <Menu.Popup className="w-60 origin-(--transform-origin) rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg outline-none transition-[opacity,scale] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
            <p className="truncate px-3 py-2 font-semibold">{user.name}</p>
            <Menu.Separator className="mb-1.5 h-px bg-border" />
            <Menu.LinkItem
              closeOnClick
              render={<Link href="/dashboard" />}
              className={itemClass}
            >
              <LayoutDashboard aria-hidden="true" />
              Dashboard
            </Menu.LinkItem>
            <Menu.Item onClick={onLogout} className={itemClass}>
              <LogOut aria-hidden="true" />
              Logout
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
