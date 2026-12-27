import { DateCell, PackageCell, StatusCell } from "@/components/booking/BookingCells";
import { DataTable } from "@/components/shared/DataTable";
import { formatTaka } from "@/lib/format";

const COLUMNS = [
  { key: "package", header: "Package", isCardTitle: true, render: (booking) => <PackageCell booking={booking} /> },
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
  { key: "status", header: "Status and payment", render: (booking) => <StatusCell booking={booking} /> },
];

/** Bookings for the admin pages. `rows` are BookingRow. */
export function BookingsTable({ caption, rows }) {
  return <DataTable caption={caption} columns={COLUMNS} rows={rows} />;
}
