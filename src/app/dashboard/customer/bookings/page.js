import { Suspense } from "react";
import { MyBookings } from "@/components/booking/MyBookings";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Your bookings | CaterPro" };

export default function MyBookingsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Your bookings</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <MyBookings />
      </Suspense>
    </div>
  );
}
