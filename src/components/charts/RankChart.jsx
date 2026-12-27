import { BarList } from "./BarList";
import { ChartCard } from "./ChartCard";

/** Who or what has the most bookings. `rows`: `{ id, label, count }`, sorted by the server. */
export function RankChart({ title, rows, emptyText }) {
  const [first] = rows;
  const summary = first
    ? `${first.label} is first, with ${first.count} ${first.count === 1 ? "booking" : "bookings"}.`
    : emptyText;

  return (
    <ChartCard title={title} summary={summary}>
      {first && <BarList rows={rows.map((row) => ({ ...row, color: "var(--chart-1)" }))} />}
    </ChartCard>
  );
}
