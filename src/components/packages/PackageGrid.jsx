import Link from "next/link";
import { EmptyState } from "@/components/shared/EmptyState";
import { PackageCard } from "@/components/shared/PackageCard";
import { PackageCardSkeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";
import { getClearedView, getPackagesHref, getPlanQuery, PACKAGES_PER_PAGE } from "./packageQuery";

// The dashboard has less room than the public page, so the width of the list counts too.
export const GRID = "grid gap-5 md:@md:grid-cols-2 lg:@2xl:grid-cols-3";
export const CARD_SIZES = "(min-width: 1024px) 290px, (min-width: 768px) 50vw, 100vw";
const SKELETONS = Array.from({ length: PACKAGES_PER_PAGE }, (_, index) => index);

export function PackageGridSkeleton() {
  return (
    <div role="status" className="@container">
      <span className="sr-only">Loading packages</span>
      <div className={GRID}>
        {SKELETONS.map((key) => (
          <PackageCardSkeleton key={key} />
        ))}
      </div>
    </div>
  );
}

function getEmptyState({ view, total, hasFilters }) {
  if (total > 0) {
    return { message: "This page of the list is empty.", action: "Go to the first page", next: { ...view, page: 1 } };
  }
  if (hasFilters) {
    return { message: "No packages match these filters.", action: "Clear filters", next: getClearedView(view) };
  }
  return { message: "Packages will appear here soon." };
}

export function PackageGrid({ packages, total, view, hasFilters }) {
  if (!packages.length) {
    const { message, action, next } = getEmptyState({ view, total, hasFilters });
    return (
      <EmptyState message={message}>
        {action && (
          <Link href={getPackagesHref(next)} className={buttonVariants({ variant: "outline" })}>
            {action}
          </Link>
        )}
      </EmptyState>
    );
  }

  const planQuery = getPlanQuery(view);
  return (
    <div className="@container">
      <ul aria-label="Packages" className={GRID}>
        {packages.map((item, index) => (
          <li key={item.id}>
            <PackageCard item={item} sizes={CARD_SIZES} query={planQuery} isFirst={index === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}
