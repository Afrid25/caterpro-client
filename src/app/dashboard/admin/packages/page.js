import { Suspense } from "react";
import { PackagesPanel } from "@/components/admin/PackagesPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Packages | CaterPro" };

export default function PackagesPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Packages</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <PackagesPanel />
      </Suspense>
    </div>
  );
}
