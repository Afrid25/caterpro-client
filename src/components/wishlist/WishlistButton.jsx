"use client";

import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/hooks/useAccount";
import { withReturnPath } from "@/lib/returnPath";
import { useWishlist } from "./WishlistProvider";

/** Saves a package. A visitor logs in first and comes back. Managers and admins do not see it. */
export function WishlistButton({ packageId, packageName, hasText = false, className }) {
  const router = useRouter();
  const { user, isLoading } = useAccount();
  const { isSaved, toggle } = useWishlist();
  if (isLoading || (user && user.role !== "customer")) return null;

  const isPressed = isSaved(packageId);

  function handleClick() {
    if (user) {
      toggle(packageId);
      return;
    }
    const { pathname, search } = window.location;
    router.push(withReturnPath("/login", `${pathname}${search}`));
  }

  return (
    <Button
      variant="outline"
      size={hasText ? "default" : "icon"}
      aria-pressed={isPressed}
      aria-label={`Save ${packageName} to your wishlist`}
      onClick={handleClick}
      className={cn(!hasText && "rounded-full", className)}
    >
      <Heart aria-hidden="true" className={cn("size-5", isPressed && "fill-primary text-primary")} />
      {hasText && (isPressed ? "Saved" : "Save")}
    </Button>
  );
}
