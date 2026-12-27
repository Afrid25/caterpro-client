import { Suspense } from "react";
import { CustomerBooking } from "@/components/booking/CustomerBooking";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Booking details | CaterPro" };

export default function CustomerBookingPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<RowsSkeleton />}>
        <CustomerBooking />
      </Suspense>
    </div>
  );
}
