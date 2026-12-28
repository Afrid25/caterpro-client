"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { getStatusLabel, StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { getDhakaDate } from "@/lib/dates";
import { formatDate, formatMonth } from "@/lib/format";
import { addMonths, getDhakaMonth, getWeeks, readMonth } from "@/lib/months";
import { getCalendarHref } from "./eventsList";
import { REQUESTS_PATH } from "./requestsList";

const WEEKDAYS = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"],
];
const linkStyles = "outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50";

/** Older phones have no `Map.groupBy`. */
function groupByDate(events) {
  const dates = [...new Set(events.map(({ eventDate }) => eventDate))];
  return new Map(dates.map((date) => [date, events.filter(({ eventDate }) => eventDate === date)]));
}

function MonthSwitch({ month }) {
  const styles = buttonVariants({ variant: "outline", size: "icon" });
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link href={getCalendarHref(addMonths(month, -1))} aria-label="Previous month" className={styles}>
        <ChevronLeft aria-hidden="true" className="size-5" />
      </Link>
      <h2 aria-live="polite" className="min-w-28 text-center text-lg font-semibold">
        {formatMonth(month)}
      </h2>
      <Link href={getCalendarHref(addMonths(month, 1))} aria-label="Next month" className={styles}>
        <ChevronRight aria-hidden="true" className="size-5" />
      </Link>
      {month !== getDhakaMonth() && (
        <Link href={getCalendarHref(getDhakaMonth())} className={buttonVariants({ variant: "ghost" })}>
          This month
        </Link>
      )}
    </div>
  );
}

function DayCell({ date, events }) {
  if (!date) return <td className="border bg-muted/40" />;
  const isToday = date === getDhakaDate();

  return (
    <td className="h-28 border p-1 align-top">
      <time
        dateTime={date}
        aria-current={isToday ? "date" : undefined}
        className={cn(
          "flex size-7 items-center justify-center rounded-full text-sm",
          isToday && "bg-primary font-semibold text-primary-foreground"
        )}
      >
        {Number(date.slice(-2))}
      </time>
      <ul className="mt-1 grid grid-cols-[minmax(0,1fr)] gap-1">
        {events.map(({ id, eventType, customer, status }) => (
          <li key={id}>
            <Link href={`${REQUESTS_PATH}/${id}`} className={cn("block rounded-md border bg-card px-1.5 py-1 text-sm", linkStyles)}>
              <span className="block truncate font-medium">{eventType}</span>
              <span className="block truncate text-muted-foreground">{customer?.name}</span>
              <span className="block truncate text-xs">{getStatusLabel(status)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </td>
  );
}

function MonthGrid({ month, eventsOf }) {
  return (
    <table className="hidden w-full table-fixed bg-card border-collapse md:table">
      <caption className="sr-only">Events in {formatMonth(month)}</caption>
      <thead>
        <tr>
          {WEEKDAYS.map(([short, full]) => (
            <th key={short} scope="col" abbr={full} className="border bg-muted p-2 text-sm font-medium">
              {short}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {getWeeks(month).map((week, weekIndex) => (
          <tr key={weekIndex}>
            {week.map((date, dayIndex) => (
              <DayCell key={date ?? `empty-${dayIndex}`} date={date} events={eventsOf.get(date) ?? []} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Seven columns are too narrow for a phone, so it gets the days that have events. */
function DayList({ eventsOf }) {
  return (
    <ul className="grid gap-5 md:hidden">
      {[...eventsOf].map(([date, events]) => (
        <li key={date}>
          <h3 className="mb-2 font-semibold">{formatDate(date)}</h3>
          <ul className="grid gap-2">
            {events.map(({ id, eventType, customer, guests, status }) => (
              <li key={id}>
                <Link
                  href={`${REQUESTS_PATH}/${id}`}
                  className={cn("flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card p-3", linkStyles)}
                >
                  <span className="min-w-0 break-words">
                    <span className="block font-medium">{eventType}</span>
                    <span className="block text-sm text-muted-foreground">
                      {customer?.name}, {guests} guests
                    </span>
                  </span>
                  <StatusBadge status={status} />
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/** Accepted events of one month: a table from tablet up, a list of days on phones. */
export function EventCalendar() {
  const month = readMonth(useSearchParams().get("month"));
  const { data: events, error, isLoading, refetch } = useApi(`/bookings/calendar?month=${month}`);
  const eventsOf = groupByDate(events ?? []);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <MonthSwitch month={month} />
      {error && <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />}
      {!error && !events && <RowsSkeleton count={3} />}
      {events && (
        <>
          <MonthGrid month={month} eventsOf={eventsOf} />
          <DayList eventsOf={eventsOf} />
          {events.length === 0 && (
            <EmptyState Icon={CalendarDays} message={`No events in ${formatMonth(month)}.`} />
          )}
        </>
      )}
    </div>
  );
}
