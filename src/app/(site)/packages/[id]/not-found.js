import Link from "next/link";
import { EmptyState } from "@/components/shared/EmptyState";
import { buttonVariants } from "@/components/ui/button";

export default function PackageNotFound() {
  return (
    <div className="page-x py-14 lg:py-22">
      <h1 className="sr-only">Package not found</h1>
      <EmptyState message="We could not find this package. It may have been removed by the caterer.">
        <Link href="/packages" className={buttonVariants()}>
          See all packages
        </Link>
      </EmptyState>
    </div>
  );
}
