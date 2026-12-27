import { Suspense } from "react";
import { ManagerDetails } from "@/components/admin/ManagerDetails";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Manager details | CaterPro" };

export default function ManagerDetailsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton count={3} />}>
        <ManagerDetails />
      </Suspense>
    </div>
  );
}
