import Link from "next/link";
import { MapPin, Phone, Users, UtensilsCrossed } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, formatTaka } from "@/lib/format";
import { NextStepButton } from "./NextStepButton";
import { REQUESTS_PATH } from "./requestsList";

function Line({ Icon, children }) {
  return (
    <li className="flex items-start gap-3">
      <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 break-words">{children}</span>
    </li>
  );
}

/** One accepted booking, with a button for its next step only. */
export function EventCard({ booking, onChanged }) {
  const { id, eventType, eventDate, customer, guests, location, total, package: item } = booking;

  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border bg-card p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold">{formatDate(eventDate)}</h2>
          <p className="break-words text-muted-foreground">
            {eventType} of {customer?.name}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>
      <ul className="grid gap-2">
        <Line Icon={UtensilsCrossed}>{item.name}</Line>
        <Line Icon={Users}>{guests} guests</Line>
        <Line Icon={MapPin}>{location}</Line>
        {customer?.phone && <Line Icon={Phone}>{customer.phone}</Line>}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4">
        <p className="text-lg font-semibold">{formatTaka(total)}</p>
        {booking.status === "completed" && <StatusBadge paymentOf={booking} />}
      </div>
      <div className="flex flex-wrap gap-2">
        <NextStepButton booking={booking} onChanged={onChanged} className="flex-1" />
        <Link
          href={`${REQUESTS_PATH}/${id}`}
          aria-label={`Details: ${eventType} of ${customer?.name}`}
          className={buttonVariants({ variant: "outline", className: "flex-1" })}
        >
          Details
        </Link>
      </div>
    </article>
  );
}
