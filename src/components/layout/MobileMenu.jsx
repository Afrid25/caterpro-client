"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";
import { isActivePath, navLinks, partnerLink } from "./navLinks";

function MenuLinks({ onNavigate }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-1">
      {[...navLinks, partnerLink].map(({ href, label }) => {
        const isActive = isActivePath(pathname, href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-12 items-center rounded-lg px-3 text-lg outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
                isActive &&
                  "font-semibold text-primary underline decoration-2 underline-offset-8"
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

function MenuAccount({ user, onNavigate, onLogout }) {
  if (user) {
    return (
      <Button variant="outline" onClick={onLogout} className="w-full">
        Logout
      </Button>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <Link
        href="/login"
        onClick={onNavigate}
        className={buttonVariants({ variant: "outline" })}
      >
        Login
      </Link>
      <Link href="/register" onClick={onNavigate} className={buttonVariants()}>
        Register
      </Link>
    </div>
  );
}

/** Menu button and side sheet for phones and tablets. */
export function MobileMenu() {
  const { user, logout } = useAccount();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  function handleLogout() {
    close();
    logout();
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
      >
        <Menu aria-hidden="true" className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-80 max-w-[85vw] flex-col overflow-y-auto overscroll-contain bg-background px-4 pt-[calc(0.625rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] outline-none transition-transform duration-300 ease-out data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none">
          <div className="mb-4 flex items-center justify-between pl-3">
            <Dialog.Title className="text-lg font-semibold">Menu</Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className={buttonVariants({ variant: "ghost", size: "icon" })}
            >
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>
          <nav aria-label="Menu">
            <MenuLinks onNavigate={close} />
          </nav>
          <div className="mt-auto border-t pt-4">
            <MenuAccount user={user} onNavigate={close} onLogout={handleLogout} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
