import { getStatusLabel } from "@/components/shared/StatusBadge";
import { BarList } from "./BarList";
import { ChartCard } from "./ChartCard";

// Darker with each step of a booking, so the order also shows without the hue.
const COLORS = {
  pending: "var(--chart-5)",
  confirmed: "color-mix(in oklch, var(--chart-3) 75%, var(--white))",
  preparation: "var(--chart-3)",
  in_progress: "color-mix(in oklch, var(--chart-3), var(--chart-2))",
  completed: "var(--chart-2)",
  rejected: "var(--chart-1)",
  cancelled: "var(--chart-4)",
};

function getSummary(rows) {
  const total = rows.reduce((sum, { count }) => sum + count, 0);
  if (total === 0) return "This chart fills up with the first booking.";
  const largest = rows.reduce((best, row) => (row.count > best.count ? row : best));
  const count = `${total} ${total === 1 ? "booking" : "bookings"} in total`;
  return `${count}. Largest group: ${largest.label}, with ${largest.count}.`;
}

/** `distribution`: `[{ status, count }]`. States without a booking are left out. */
export function StatusChart({ distribution }) {
  const rows = distribution
    .filter(({ count }) => count > 0)
    .map(({ status, count }) => ({ id: status, label: getStatusLabel(status), count, color: COLORS[status] }));

  return (
    <ChartCard title="Bookings by status" summary={getSummary(rows)}>
      {rows.length > 0 && <BarList rows={rows} />}
    </ChartCard>
  );
}
