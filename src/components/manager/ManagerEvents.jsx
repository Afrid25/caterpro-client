"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarDays, List } from "lucide-react";
import { TabbedList } from "@/components/shared/TabbedList";
import { buttonVariants } from "@/components/ui/button";
import { EventCalendar } from "./EventCalendar";
import { EventCard } from "./EventCard";
import { EVENTS_PATH, eventsList, getCalendarHref, isCalendarView } from "./eventsList";

const SEARCH = { id: "event-search", label: "Search events", placeholder: "Customer name" };

function ViewSwitch({ isCalendar }) {
  const views = [
    { label: "List", href: EVENTS_PATH, Icon: List, isCurrent: !isCalendar },
    { label: "Calendar", href: getCalendarHref(), Icon: CalendarDays, isCurrent: isCalendar },
  ];
  return (
    <nav aria-label="Events view" className="flex gap-2">
      {views.map(({ label, href, Icon, isCurrent }) => (
        <Link
          key={label}
          href={href}
          aria-current={isCurrent ? "page" : undefined}
          className={buttonVariants({ variant: isCurrent ? "default" : "outline" })}
        >
          <Icon aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

/** Accepted bookings, split by how far they are. */
function EventLists() {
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

export function ManagerEvents() {
  const isCalendar = isCalendarView(useSearchParams());

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <ViewSwitch isCalendar={isCalendar} />
      {isCalendar ? <EventCalendar /> : <EventLists />}
    </div>
  );
}
