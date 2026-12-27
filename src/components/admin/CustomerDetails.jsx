"use client";

import { CalendarCheck, Wallet } from "lucide-react";
import { ProfileSummary } from "@/components/dashboard/ProfileSummary";
import { StatGrid } from "@/components/dashboard/StatGrid";
import { Facts } from "@/components/shared/Facts";
import { StatCard } from "@/components/shared/StatCard";
import { formatDate, formatTaka } from "@/lib/format";
import { CUSTOMERS_PATH } from "./customersList";
import { RecentBookings } from "./RecentBookings";
import { RecordScreen } from "./RecordScreen";
import { RoleDialog } from "./RoleDialog";

function Details({ user, onChanged }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="sr-only">{user.name}</h1>
        <ProfileSummary user={user} />
        {user.role === "customer" && <RoleDialog user={user} onChanged={onChanged} />}
      </div>
      <StatGrid className="xl:grid-cols-2">
        <StatCard label="Bookings" value={user.bookingCount} Icon={CalendarCheck} />
        <StatCard label="Total paid" value={formatTaka(user.totalPaid)} note="All paid payments" Icon={Wallet} />
      </StatGrid>
      <Facts
        title="Account"
        facts={[
          ["Email", user.email],
          ["Phone", user.phone],
          ["Address", user.address],
          ["Registered", formatDate(user.createdAt)],
        ]}
      />
      <RecentBookings bookings={user.recentBookings} emptyText="This customer has no bookings yet." />
    </>
  );
}

/** One customer. It stays open after a role change, so the admin sees the new role. */
export function CustomerDetails() {
  return (
    <RecordScreen listPath={CUSTOMERS_PATH} listLabel="All customers" getApiPath={(id) => `/users/${id}`}>
      {({ record, refetch }) => <Details user={record} onChanged={refetch} />}
    </RecordScreen>
  );
}
