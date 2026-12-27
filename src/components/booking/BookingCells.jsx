import { PlatePhoto } from "@/components/shared/PlatePhoto";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/format";

/** Cells that the booking lists share. Give them the whole booking. */
export function PackageCell({ booking }) {
  const { package: item, eventType } = booking;
  return (
    <span className="flex items-center gap-3 md:max-w-64">
      <PlatePhoto src={item.image} sizes="48px" className="size-12 shrink-0 md:max-xl:hidden" />
      <span className="min-w-0">
        <span className="block break-words">{item.name}</span>
        <span className="block text-sm font-normal text-muted-foreground">{eventType}</span>
      </span>
    </span>
  );
}

export function DateCell({ booking }) {
  return (
    <div className="whitespace-nowrap md:max-lg:whitespace-normal">
      <p>{formatDate(booking.eventDate)}</p>
      <p className="text-sm text-muted-foreground">{booking.guests} guests</p>
    </div>
  );
}

export function StatusCell({ booking }) {
  return (
    <div className="flex flex-col items-end gap-1.5 md:items-start">
      <StatusBadge status={booking.status} />
      <StatusBadge paymentOf={booking} />
    </div>
  );
}
