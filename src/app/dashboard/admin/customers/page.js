import { Suspense } from "react";
import { CustomersPanel } from "@/components/admin/CustomersPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Customers | CaterPro" };

export default function CustomersPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Customers</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <CustomersPanel />
      </Suspense>
    </div>
  );
}
