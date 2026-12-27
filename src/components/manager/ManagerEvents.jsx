"use client";

import { CalendarDays } from "lucide-react";
import { TabbedList } from "@/components/shared/TabbedList";
import { EventCard } from "./EventCard";
import { eventsList } from "./eventsList";

const SEARCH = { id: "event-search", label: "Search events", placeholder: "Customer name" };

/** Accepted bookings, split by how far they are. */
export function ManagerEvents() {
  return (
    <TabbedList list={eventsList} label="Event lists" search={SEARCH} Icon={CalendarDays}>
      {({ rows, tab, refetch }) => (
        <ul aria-label={`${tab.label} events`} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((booking) => (
            <li key={booking.id} className="min-w-0">
              <EventCard booking={booking} onChanged={refetch} />
            </li>
          ))}
        </ul>
      )}
    </TabbedList>
  );
}
