"use client";

import Link from "next/link";
import { EmptyState } from "@/components/shared/EmptyState";
import { Facts } from "@/components/shared/Facts";
import { Photo } from "@/components/shared/Photo";
import { PlateMotif } from "@/components/shared/PlateMotif";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { adminBookingsList } from "./adminBookings";
import { ManagerActions } from "./ManagerActions";
import { MANAGERS_PATH } from "./managerTabs";
import { PackagesTable } from "./PackagesTable";
import { RecentBookings } from "./RecentBookings";
import { RecordScreen } from "./RecordScreen";

function getBadge({ status, user }) {
  if (status !== "approved") return status;
  return user.isActive ? "active" : "inactive";
}

function ManagerPackages({ packages, onChanged }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <h2 className="text-lg font-semibold">Packages ({packages.length})</h2>
      {packages.length ? (
        <PackagesTable rows={packages} onChanged={onChanged} />
      ) : (
        <EmptyState message="This manager has no packages yet." />
      )}
    </section>
  );
}

function ManagerBookings({ manager }) {
  const { userId, openBookingCount, recentBookings } = manager;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <RecentBookings bookings={recentBookings} emptyText="This manager has no bookings yet." />
      {recentBookings.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">Open bookings: {openBookingCount}</p>
          <Link
            href={adminBookingsList.getHref({ values: { managerId: userId } })}
            className={buttonVariants({ variant: "outline" })}
          >
            All bookings of this caterer
          </Link>
        </div>
      )}
    </div>
  );
}

function Details({ manager, onChanged }) {
  const { businessName, description, contactNumber, address, image, rejectionReason, user } = manager;

  return (
    <>
      <div className="flex flex-col gap-5 md:flex-row md:items-start">
        <div className="relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-skeleton md:w-64">
          <Photo
            src={image}
            alt={`Photo of ${businessName}`}
            sizes="(min-width: 768px) 256px, 100vw"
            className="object-cover"
            fallback={<PlateMotif className="w-2/5" />}
          />
        </div>
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight break-words lg:text-[2.75rem] lg:leading-[1.1]">
            {businessName}
          </h1>
          <StatusBadge status={getBadge(manager)} className="mt-3" />
          <div className="mt-5 flex flex-wrap gap-2">
            <ManagerActions manager={manager} onChanged={onChanged} />
          </div>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <Facts
          title="Business"
          facts={[
            ["About", description],
            ["Contact number", contactNumber],
            ["Address", address],
            ["Reason for the rejection", rejectionReason],
          ]}
        />
        <Facts
          title="Account"
          facts={[
            ["Name", user.name],
            ["Email", user.email],
            ["Phone", user.phone],
            ["Registered", formatDate(user.createdAt)],
          ]}
        />
      </div>
      {manager.status === "approved" && (
        <>
          <ManagerPackages packages={manager.packages} onChanged={onChanged} />
          <ManagerBookings manager={manager} />
        </>
      )}
    </>
  );
}

/** One application or manager, with everything an admin needs to decide. */
export function ManagerDetails() {
  return (
    <RecordScreen listPath={MANAGERS_PATH} listLabel="All managers" getApiPath={(id) => `/managers/${id}`}>
      {({ record, refetch }) => <Details manager={record} onChanged={refetch} />}
    </RecordScreen>
  );
}
