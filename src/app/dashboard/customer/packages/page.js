import { Suspense } from "react";
import { EXPLORE_PATH } from "@/components/dashboard/dashboardLinks";
import { PackageGridSkeleton } from "@/components/packages/PackageGrid";
import { PackageList } from "@/components/packages/PackageList";

export const metadata = { title: "Explore packages | CaterPro" };

export default function ExplorePackagesPage({ searchParams }) {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Explore packages</h1>
      <Suspense fallback={<PackageGridSkeleton />}>
        <PackageList searchParams={searchParams} path={EXPLORE_PATH} />
      </Suspense>
    </div>
  );
}
