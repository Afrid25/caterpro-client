import { Suspense } from "react";
import { BookingRequests } from "@/components/manager/BookingRequests";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Booking requests | CaterPro" };

export default function BookingRequestsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Booking requests</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <BookingRequests />
      </Suspense>
    </div>
  );
}
