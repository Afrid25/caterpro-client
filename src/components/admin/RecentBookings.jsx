import { CalendarCheck } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { BookingsTable } from "./BookingsTable";

/** The newest bookings of one person. `emptyText` is for someone without a booking. */
export function RecentBookings({ bookings, emptyText }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <h2 className="text-lg font-semibold">Recent bookings</h2>
      {bookings.length ? (
        <BookingsTable caption="Recent bookings" rows={bookings} />
      ) : (
        <EmptyState Icon={CalendarCheck} message={emptyText} />
      )}
    </section>
  );
}
