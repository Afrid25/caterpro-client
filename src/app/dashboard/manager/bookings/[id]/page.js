import { Suspense } from "react";
import { ManagerBooking } from "@/components/manager/ManagerBooking";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Booking details | CaterPro" };

export default function ManagerBookingPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <ManagerBooking />
      </Suspense>
    </div>
  );
}
