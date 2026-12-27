"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { EXPLORE_PATH } from "@/components/dashboard/dashboardLinks";
import { CARD_SIZES, GRID, PackageGridSkeleton } from "@/components/packages/PackageGrid";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { PackageCard } from "@/components/shared/PackageCard";
import { buttonVariants } from "@/components/ui/button";
import { useWishlist } from "./WishlistProvider";

/** The saved packages, newest first. One that is removed here disappears at once. */
export function Wishlist() {
  const { items, error, isLoading, refetch, isSaved } = useWishlist();
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!items) return <PackageGridSkeleton />;

  const saved = items.filter(({ id }) => isSaved(id));
  if (!saved.length) {
    return (
      <EmptyState message="You have not saved a package yet. Tap the heart on a package to keep it here." Icon={Heart}>
        <Link href={EXPLORE_PATH} className={buttonVariants()}>
          Explore packages
        </Link>
      </EmptyState>
    );
  }

  return (
    <div className="@container">
      <ul aria-label="Saved packages" className={GRID}>
        {saved.map((item) => (
          <li key={item.id}>
            <PackageCard item={item} sizes={CARD_SIZES} />
          </li>
        ))}
      </ul>
    </div>
  );
}
