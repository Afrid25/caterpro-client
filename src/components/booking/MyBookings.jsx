"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { EXPLORE_PATH } from "@/components/dashboard/dashboardLinks";
import { DataTable } from "@/components/shared/DataTable";
import { TabbedList } from "@/components/shared/TabbedList";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import { DateCell, PackageCell, StatusCell } from "./BookingCells";
import { CUSTOMER_BOOKINGS_PATH } from "./bookingPaths";
import { CancelBooking } from "./CancelBooking";
import { customerBookingsList } from "./customerBookings";

/** Also used by the overview. `onChanged` must load the bookings again. */
export function getMyBookingColumns(onChanged) {
  return [
    { key: "package", header: "Package", isCardTitle: true, render: (booking) => <PackageCell booking={booking} /> },
    { key: "date", header: "Date and guests", render: (booking) => <DateCell booking={booking} /> },
    { key: "total", header: "Total", render: ({ total }) => formatTaka(total) },
    { key: "status", header: "Status and payment", render: (booking) => <StatusCell booking={booking} /> },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (booking) => (
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:flex-col md:items-end xl:flex-row xl:flex-nowrap xl:justify-end">
          {booking.status === "pending" && <CancelBooking booking={booking} onChanged={onChanged} />}
          <Link
            href={`${CUSTOMER_BOOKINGS_PATH}/${booking.id}`}
            aria-label={`Details: ${booking.package.name}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Details
          </Link>
        </div>
      ),
    },
  ];
}

/** The bookings of the customer, newest first. */
export function MyBookings() {
  return (
    <TabbedList
      list={customerBookingsList}
      label="Booking lists"
      Icon={CalendarCheck}
      emptyAction={
        <Link href={EXPLORE_PATH} className={buttonVariants()}>
          Explore packages
        </Link>
      }
    >
      {({ rows, tab, refetch }) => (
        <DataTable caption={`${tab.label} bookings`} columns={getMyBookingColumns(refetch)} rows={rows} />
      )}
    </TabbedList>
  );
}
