import { Suspense } from "react";
import { PackageView } from "@/components/admin/PackageView";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Package details | CaterPro" };

export default function PackageViewPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <PackageView />
      </Suspense>
    </div>
  );
}
