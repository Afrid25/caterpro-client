import Link from "next/link";
import { DateCell, PackageCell, StatusCell } from "@/components/booking/BookingCells";
import { DataTable } from "@/components/shared/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import { ADMIN_BOOKINGS_PATH } from "./adminBookings";

/** The full list also tells about issues and fraud. The short lists of one person do not. */
function AdminStatus({ booking }) {
  return (
    <div className="grid justify-items-end gap-1.5 md:justify-items-start">
      <StatusCell booking={booking} />
      {booking.openIssueCount > 0 && <StatusBadge status="open_issue" />}
      {booking.isFraudulent && <StatusBadge status="fraud" />}
    </div>
  );
}

const COLUMNS = [
  {
    key: "package",
    header: "Package",
    isCardTitle: true,
    // Narrower than in other lists, so the payment badge stays in view next to the button.
    render: (booking) => (
      <div className="md:max-w-52">
        <PackageCell booking={booking} />
      </div>
    ),
  },
  {
    key: "people",
    header: "Customer and caterer",
    render: ({ customer, manager }) => (
      <div className="md:max-w-48">
        <p className="break-words">{customer?.name}</p>
        <p className="text-sm break-words text-muted-foreground">{manager?.businessName}</p>
      </div>
    ),
  },
  { key: "date", header: "Date and guests", render: (booking) => <DateCell booking={booking} /> },
  { key: "total", header: "Total", render: ({ total }) => formatTaka(total) },
  { key: "status", header: "Status and payment", render: (booking) => <AdminStatus booking={booking} /> },
  {
    key: "actions",
    header: "",
    align: "right",
    render: ({ id, package: item, customer }) => (
      <Link
        href={`${ADMIN_BOOKINGS_PATH}/${id}`}
        aria-label={`Details: ${item.name} for ${customer?.name}`}
        className={buttonVariants({ variant: "outline", className: "max-md:mt-2" })}
      >
        Details
      </Link>
    ),
  },
];

/** Bookings for the admin pages. `rows` are BookingRow. */
export function BookingsTable({ caption, rows }) {
  return <DataTable caption={caption} columns={COLUMNS} rows={rows} />;
}
