import Link from "next/link";
import { getPackagesHref, readPackageView } from "@/components/packages/packageQuery";
import { EmptyState } from "@/components/shared/EmptyState";
import { buttonVariants } from "@/components/ui/button";
import { EVENT_CATEGORIES } from "@/lib/constants";

/** The package cannot be booked any more. Offers packages of the same category. */
export function PackageGone({ message, categoryName }) {
  const category = EVENT_CATEGORIES.find(({ label }) => label === categoryName)?.slug;

  return (
    <EmptyState message={message}>
      <Link href={getPackagesHref(readPackageView({ category }))} className={buttonVariants()}>
        See similar packages
      </Link>
    </EmptyState>
  );
}
