import { Suspense } from "react";
import { AdminBookingsPanel } from "@/components/admin/AdminBookingsPanel";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Bookings | CaterPro" };

export default function AdminBookingsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Bookings</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <AdminBookingsPanel />
      </Suspense>
    </div>
  );
}
