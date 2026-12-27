"use client";

import Link from "next/link";
import { Users } from "lucide-react";
import { UserAvatar } from "@/components/layout/UserAvatar";
import { DataTable } from "@/components/shared/DataTable";
import { FilteredList } from "@/components/shared/FilteredList";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { CUSTOMERS_PATH, customersList } from "./customersList";
import { RoleDialog } from "./RoleDialog";

const SEARCH = { id: "customer-search", label: "Search customers", placeholder: "Name or email" };

function getColumns(onChanged) {
  return [
    {
      key: "name",
      header: "Customer",
      isCardTitle: true,
      render: (user) => (
        <span className="flex items-center gap-3 md:max-w-72">
          <span className="shrink-0">
            <UserAvatar user={user} />
          </span>
          <span className="min-w-0">
            <span className="block break-words">{user.name}</span>
            <span className="block text-sm font-normal break-all text-muted-foreground">{user.email}</span>
          </span>
        </span>
      ),
    },
    { key: "phone", header: "Phone", render: ({ phone }) => phone ?? "Not given" },
    { key: "bookingCount", header: "Bookings", render: ({ bookingCount }) => bookingCount },
    { key: "createdAt", header: "Registered", render: ({ createdAt }) => formatDate(createdAt) },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (user) => (
        <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:flex-nowrap md:justify-end">
          <Link
            href={`${CUSTOMERS_PATH}/${user.id}`}
            aria-label={`Details of ${user.name}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Details
          </Link>
          <RoleDialog user={user} onChanged={onChanged} />
        </div>
      ),
    },
  ];
}

export function CustomersPanel() {
  return (
    <FilteredList list={customersList} search={SEARCH} Icon={Users} emptyText="No customer has registered yet.">
      {({ rows, refetch }) => <DataTable caption="Customers" columns={getColumns(refetch)} rows={rows} />}
    </FilteredList>
  );
}
