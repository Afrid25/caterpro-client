import { Suspense } from "react";
import { MyPackages } from "@/components/manager/MyPackages";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Your packages | CaterPro" };

export default function MyPackagesPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Your packages</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <MyPackages />
      </Suspense>
    </div>
  );
}
