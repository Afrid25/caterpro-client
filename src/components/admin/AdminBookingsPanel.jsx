"use client";

import { CalendarCheck } from "lucide-react";
import { FilteredList } from "@/components/shared/FilteredList";
import { useManagerOptions } from "@/hooks/useManagerOptions";
import { adminBookingsList } from "./adminBookings";
import { BookingsTable } from "./BookingsTable";

const SEARCH = { id: "booking-search", label: "Search bookings", placeholder: "Customer name or email" };

export function AdminBookingsPanel() {
  const managerId = useManagerOptions();

  return (
    <FilteredList
      list={adminBookingsList}
      search={SEARCH}
      options={{ managerId }}
      Icon={CalendarCheck}
      emptyText="No customer has requested a package yet."
    >
      {({ rows }) => <BookingsTable caption="Bookings" rows={rows} />}
    </FilteredList>
  );
}
