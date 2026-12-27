"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";
import { withReturnPath } from "@/lib/returnPath";

const LABEL = "Book This Package";

/** Why this user cannot book, or an empty text. The server checks everything again. */
export function getBlockReason({ user, isAvailable }) {
  if (!isAvailable) return "Currently unavailable";
  if (user && user.role !== "customer") return "Only customers can request a booking";
  return "";
}

/** A visitor logs in first and comes back to the booking page. */
export function BookAction({ bookingPath, isAvailable, isGuestCountValid, className }) {
  const { user, isLoading } = useAccount();
  const isBlocked = Boolean(getBlockReason({ user, isAvailable }));

  if (isLoading || isBlocked || !isGuestCountValid) {
    return (
      <Button disabled className={className}>
        {LABEL}
      </Button>
    );
  }
  return (
    <Link
      href={user ? bookingPath : withReturnPath("/login", bookingPath)}
      className={buttonVariants({ className })}
    >
      {LABEL}
    </Link>
  );
}
