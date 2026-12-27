"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { MenuList } from "@/components/shared/MenuList";
import { SideSheet } from "@/components/shared/SideSheet";
import { buttonVariants } from "@/components/ui/button";

/** Shows the menu of a package as customers see it, without leaving the list. */
export function MenuSheet({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SideSheet
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      title={item.name}
      trigger={
        <Dialog.Trigger aria-label={`Menu of ${item.name}`} className={buttonVariants({ variant: "outline" })}>
          Menu
        </Dialog.Trigger>
      }
    >
      <MenuList items={item.menuItems} className="px-3 pb-4" />
    </SideSheet>
  );
}
