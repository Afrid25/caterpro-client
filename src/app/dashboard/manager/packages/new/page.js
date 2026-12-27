import { Suspense } from "react";
import { PackageEditor } from "@/components/manager/PackageEditor";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "New package | CaterPro" };

export default function NewPackagePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <PackageEditor title="New package" />
      </Suspense>
    </div>
  );
}
