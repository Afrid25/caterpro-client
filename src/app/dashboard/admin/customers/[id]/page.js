import { Suspense } from "react";
import { CustomerDetails } from "@/components/admin/CustomerDetails";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Customer details | CaterPro" };

export default function CustomerDetailsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <CustomerDetails />
      </Suspense>
    </div>
  );
}
