"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";
import { UserMenu } from "./UserMenu";

/** Right side of the navbar: skeleton, profile menu, or Login and Register. */
export function NavAccount() {
  const { user, isLoading, logout } = useAccount();

  if (isLoading) {
    return (
      <span role="status" className="flex size-11 items-center justify-center">
        <span className="size-10 animate-pulse rounded-full bg-muted motion-reduce:animate-none" />
        <span className="sr-only">Loading account</span>
      </span>
    );
  }

  if (user) return <UserMenu user={user} onLogout={logout} />;

  return (
    <div className="flex items-center gap-2">
      <Link href="/login" className={buttonVariants({ variant: "ghost" })}>
        Login
      </Link>
      <Link href="/register" className={buttonVariants()}>
        Register
      </Link>
    </div>
  );
}
