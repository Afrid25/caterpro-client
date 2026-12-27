"use client";

import { CalendarCheck, CircleCheck, Clock, Store, Users, UtensilsCrossed, Wallet } from "lucide-react";
import { RankChart } from "@/components/charts/RankChart";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { StatusChart } from "@/components/charts/StatusChart";
import { StatCard } from "@/components/shared/StatCard";
import { formatTaka } from "@/lib/format";
import { FIVE_CARDS, StatGrid } from "./StatGrid";
import { StatsScreen } from "./StatsScreen";

function Cards({ stats }) {
  const { awaitingPayment } = stats;
  return (
    <div className="grid gap-3">
      <StatGrid className={FIVE_CARDS}>
        <StatCard label="Customers" value={stats.customers} Icon={Users} />
        <StatCard label="Managers" value={stats.managers} Icon={Store} />
        <StatCard label="Packages" value={stats.packages} Icon={UtensilsCrossed} />
        <StatCard label="Bookings" value={stats.bookings} Icon={CalendarCheck} />
        <StatCard label="Completed events" value={stats.completedEvents} Icon={CircleCheck} />
      </StatGrid>
      <StatGrid className="xl:grid-cols-2">
        <StatCard label="Platform revenue" value={formatTaka(stats.revenue)} note="All paid payments" Icon={Wallet} />
        <StatCard
          label="Awaiting Payment"
          value={formatTaka(awaitingPayment.amount)}
          note={`Completed bookings: ${awaitingPayment.count}`}
          Icon={Clock}
        />
      </StatGrid>
    </div>
  );
}

export function AdminOverview() {
  return (
    <StatsScreen path="/stats/admin">
      {({ stats }) => (
        <>
          <Cards stats={stats} />
          <RevenueChart months={stats.monthlyRevenue} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2 lg:items-start">
            <StatusChart distribution={stats.statusDistribution} />
            <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
              <RankChart
                title="Popular packages"
                rows={stats.popularPackages.map(({ id, name, count }) => ({ id, label: name, count }))}
                emptyText="The most requested packages will appear here."
              />
              <RankChart
                title="Bookings per manager"
                rows={stats.bookingsPerManager.map(({ id, businessName, count }) => ({ id, label: businessName, count }))}
                emptyText="The busiest managers will appear here."
              />
            </div>
          </div>
        </>
      )}
    </StatsScreen>
  );
}
