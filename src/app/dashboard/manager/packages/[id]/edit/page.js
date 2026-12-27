import { Suspense } from "react";
import { PackageEditor } from "@/components/manager/PackageEditor";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Edit package | CaterPro" };

export default function EditPackagePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <PackageEditor title="Edit package" />
      </Suspense>
    </div>
  );
}
