"use client";

import { BadgeCheck, CalendarCheck, CalendarDays, CircleCheck, Clock, Inbox, UtensilsCrossed, Wallet } from "lucide-react";
import { RankChart } from "@/components/charts/RankChart";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { StatusChart } from "@/components/charts/StatusChart";
import { StatCard } from "@/components/shared/StatCard";
import { formatTaka } from "@/lib/format";
import { StatGrid } from "./StatGrid";
import { StatsScreen } from "./StatsScreen";

function Cards({ stats }) {
  const { awaitingPayment } = stats;
  return (
    <StatGrid>
      <StatCard label="Total packages" value={stats.totalPackages} Icon={UtensilsCrossed} />
      <StatCard label="Booking requests" value={stats.bookingRequests} note="Waiting for your answer" Icon={Inbox} />
      <StatCard label="Confirmed" value={stats.confirmed} note="Accepted, not finished yet" Icon={CalendarCheck} />
      <StatCard label="Completed" value={stats.completed} note="Events that are over" Icon={CircleCheck} />
      <StatCard label="Total revenue received" value={formatTaka(stats.totalRevenue)} note="All paid payments" Icon={Wallet} />
      <StatCard label="This month" value={formatTaka(stats.receivedThisMonth)} note="Paid in this month" Icon={CalendarDays} />
      <StatCard
        label="Awaiting Payment"
        value={formatTaka(awaitingPayment.amount)}
        note={`Completed bookings: ${awaitingPayment.count}`}
        Icon={Clock}
      />
      <StatCard label="Successful transactions" value={stats.successfulTransactions} Icon={BadgeCheck} />
    </StatGrid>
  );
}

export function ManagerOverview() {
  return (
    <StatsScreen path="/stats/manager">
      {({ stats }) => (
        <>
          <Cards stats={stats} />
          <RevenueChart months={stats.monthlyRevenue} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
            <StatusChart distribution={stats.statusDistribution} />
            <RankChart
              title="Popular packages"
              rows={stats.popularPackages.map(({ id, name, count }) => ({ id, label: name, count }))}
              emptyText="Your most requested packages will appear here."
            />
          </div>
        </>
      )}
    </StatsScreen>
  );
}
