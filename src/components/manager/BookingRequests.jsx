"use client";

import Link from "next/link";
import { Inbox } from "lucide-react";
import { DateCell, PackageCell, StatusCell } from "@/components/booking/BookingCells";
import { DataTable } from "@/components/shared/DataTable";
import { TabbedList } from "@/components/shared/TabbedList";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import { REQUESTS_PATH, requestsList } from "./requestsList";

const SEARCH = { id: "request-search", label: "Search requests", placeholder: "Customer name" };

const COLUMNS = [
  {
    key: "package",
    header: "Package and event type",
    isCardTitle: true,
    render: (booking) => <PackageCell booking={booking} />,
  },
  {
    key: "customer",
    header: "Customer and location",
    render: ({ customer, location }) => (
      <div className="md:max-w-48">
        <p>{customer?.name}</p>
        <p className="text-sm text-muted-foreground">{location}</p>
      </div>
    ),
  },
  { key: "date", header: "Date and guests", render: (booking) => <DateCell booking={booking} /> },
  { key: "total", header: "Total", render: ({ total }) => formatTaka(total) },
  { key: "status", header: "Status and payment", render: (booking) => <StatusCell booking={booking} /> },
  {
    key: "actions",
    header: "",
    align: "right",
    // Accept and Reject are on the details page, next to the other events of that day.
    render: ({ id, status, customer }) => (
      <Link
        href={`${REQUESTS_PATH}/${id}`}
        aria-label={`${status === "pending" ? "Review" : "Details"}: ${customer?.name}`}
        className={buttonVariants({
          variant: status === "pending" ? "default" : "outline",
          className: "max-md:mt-2 max-md:w-full",
        })}
      >
        {status === "pending" ? "Review" : "Details"}
      </Link>
    ),
  },
];

/** Requests for the packages of this manager, newest first. */
export function BookingRequests() {
  return (
    <TabbedList list={requestsList} label="Request lists" search={SEARCH} Icon={Inbox}>
      {({ rows, tab }) => <DataTable caption={`${tab.label} requests`} columns={COLUMNS} rows={rows} />}
    </TabbedList>
  );
}
