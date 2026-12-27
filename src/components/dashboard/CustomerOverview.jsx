"use client";

import Link from "next/link";
import { CalendarCheck, CircleCheck, Clock, ListChecks, Wallet } from "lucide-react";
import { CUSTOMER_BOOKINGS_PATH } from "@/components/booking/bookingPaths";
import { getMyBookingColumns } from "@/components/booking/MyBookings";
import { StatusChart } from "@/components/charts/StatusChart";
import { DataTable } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatCard } from "@/components/shared/StatCard";
import { buttonVariants } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import { EXPLORE_PATH } from "./dashboardLinks";
import { FIVE_CARDS, StatGrid } from "./StatGrid";
import { StatsScreen } from "./StatsScreen";

function Cards({ stats }) {
  return (
    <StatGrid className={FIVE_CARDS}>
      <StatCard label="Total bookings" value={stats.totalBookings} Icon={ListChecks} />
      <StatCard label="Pending" value={stats.pending} note="Waiting for the caterer" Icon={Clock} />
      <StatCard label="Confirmed" value={stats.confirmed} note="Accepted, not finished yet" Icon={CalendarCheck} />
      <StatCard label="Completed" value={stats.completed} note="The event is over" Icon={CircleCheck} />
      <StatCard label="Total paid" value={formatTaka(stats.totalPaid)} note="All paid payments" Icon={Wallet} />
    </StatGrid>
  );
}

function RecentBookings({ bookings, onChanged }) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Recent bookings</h2>
        <Link href={CUSTOMER_BOOKINGS_PATH} className={buttonVariants({ variant: "link", className: "-mr-4" })}>
          All bookings
        </Link>
      </div>
      <DataTable caption="Recent bookings" columns={getMyBookingColumns(onChanged)} rows={bookings} />
    </section>
  );
}

export function CustomerOverview() {
  return (
    <StatsScreen path="/stats/customer">
      {({ stats, refetch }) => (
        <>
          <Cards stats={stats} />
          {stats.totalBookings === 0 ? (
            <EmptyState message="You have no bookings yet. Choose a package to request your date." Icon={CalendarCheck}>
              <Link href={EXPLORE_PATH} className={buttonVariants()}>
                Explore packages
              </Link>
            </EmptyState>
          ) : (
            <>
              <StatusChart distribution={stats.statusDistribution} />
              <RecentBookings bookings={stats.recentBookings} onChanged={refetch} />
            </>
          )}
        </>
      )}
    </StatsScreen>
  );
}
