import Link from "next/link";
import { CalendarClock } from "lucide-react";
import { formatDate } from "@/lib/format";
import { REQUESTS_PATH } from "./requestsList";

export function getSameDateText({ sameDateEvents = [], eventDate }) {
  const count = sameDateEvents.length;
  if (count === 0) return "";
  return `You already have ${count === 1 ? "1 event" : `${count} events`} on ${formatDate(eventDate)}.`;
}

/** Only a hint. A manager can run more than one event on a day. */
export function SameDateNotice({ booking }) {
  const text = getSameDateText(booking);
  if (!text) return null;

  return (
    <section aria-label="Other events on this date" className="flex items-start gap-3 rounded-xl border bg-muted p-4">
      <CalendarClock aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0">
        <p className="font-semibold">{text}</p>
        <ul className="mt-1">
          {booking.sameDateEvents.map(({ id, eventType, guests, location }) => (
            <li key={id}>
              <Link
                href={`${REQUESTS_PATH}/${id}`}
                className="inline-block rounded-sm py-1.5 break-words underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {eventType}, {guests} guests, {location}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-1 text-sm text-muted-foreground">You can still accept this request.</p>
      </div>
    </section>
  );
}
