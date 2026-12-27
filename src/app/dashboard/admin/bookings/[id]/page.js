import { Suspense } from "react";
import { AdminBooking } from "@/components/admin/AdminBooking";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Booking details | CaterPro" };

export default function AdminBookingPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <AdminBooking />
      </Suspense>
    </div>
  );
}
