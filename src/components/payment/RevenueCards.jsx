import { BadgeCheck, CalendarDays, Clock, Wallet } from "lucide-react";
import { ErrorState } from "@/components/shared/ErrorState";
import { Skeleton } from "@/components/shared/Skeletons";
import { StatCard } from "@/components/shared/StatCard";
import { formatTaka } from "@/lib/format";

const GRID = "grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 xl:grid-cols-4";

function countBookings(count) {
  return `${count} completed ${count === 1 ? "booking" : "bookings"}`;
}

/**
 * `summary` is the `useApi` answer of `/payments/summary`. The server sums paid payments only: of this
 * manager, or of the platform for an admin.
 */
export function RevenueCards({ summary }) {
  const { data, error, isLoading, refetch } = summary;
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!data) {
    return (
      <div role="status" className={GRID}>
        <span className="sr-only">Loading</span>
        {["total", "month", "awaiting", "count"].map((key) => (
          <Skeleton key={key} className="h-28 rounded-xl" />
        ))}
      </div>
    );
  }

  const { totalRevenue, receivedThisMonth, awaitingPayment, successfulTransactions } = data;
  return (
    <div className={GRID}>
      <StatCard label="Total revenue received" value={formatTaka(totalRevenue)} note="All paid payments" Icon={Wallet} />
      <StatCard label="This month" value={formatTaka(receivedThisMonth)} note="Paid in this month" Icon={CalendarDays} />
      <StatCard
        label="Awaiting Payment"
        value={formatTaka(awaitingPayment.amount)}
        note={countBookings(awaitingPayment.count)}
        Icon={Clock}
      />
      <StatCard label="Successful transactions" value={successfulTransactions} Icon={BadgeCheck} />
    </div>
  );
}
