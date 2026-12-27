import { Suspense } from "react";
import { PackageGridSkeleton } from "@/components/packages/PackageGrid";
import { PackageList } from "@/components/packages/PackageList";

export const metadata = {
  title: "Catering packages | CaterPro",
  description: "Fixed-price catering packages for weddings, offices, birthdays, outdoor events and families.",
};

export default function PackagesPage({ searchParams }) {
  return (
    <div className="page-x py-8 lg:py-12">
      <h1 className="text-3xl font-bold tracking-tight lg:text-[2.75rem] lg:leading-[1.1]">Catering packages</h1>
      <p className="mt-2 mb-6 max-w-2xl text-muted-foreground lg:mb-8">
        Every price is fixed and per person. Choose a package, then request your date.
      </p>
      <Suspense fallback={<PackageGridSkeleton />}>
        <PackageList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
