"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/shared/Skeletons";
import { formatMonth, formatTaka } from "@/lib/format";
import { ChartCard } from "./ChartCard";

const RevenueBars = dynamic(() => import("./RevenueBars"), {
  ssr: false,
  loading: () => <Skeleton className="size-full" />,
});

function getSummary(months, total) {
  if (total === 0) return "No payment arrived in the last 12 months.";
  const best = months.reduce((top, month) => (month.amount > top.amount ? month : top));
  return `${formatTaka(total)} in the last 12 months. Best month: ${formatMonth(best.month)}, with ${formatTaka(best.amount)}.`;
}

/** The same numbers as the bars, for screen readers and for exact values without a mouse. */
function MonthTable({ months }) {
  return (
    <details className="mt-4 text-sm">
      <summary className="w-fit cursor-pointer rounded-lg py-3 pr-3 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        Show the numbers
      </summary>
      <table className="w-full max-w-sm text-left">
        <thead>
          <tr className="border-b text-muted-foreground">
            <th scope="col" className="py-2 font-medium">Month</th>
            <th scope="col" className="py-2 text-right font-medium">Received</th>
          </tr>
        </thead>
        <tbody>
          {months.map(({ month, amount }) => (
            <tr key={month} className="border-b last:border-b-0">
              <th scope="row" className="py-2 font-normal">{formatMonth(month)}</th>
              <td className="py-2 text-right font-medium tabular-nums">{formatTaka(amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/** `months`: 12 rows `{ month: "2027-01", amount }`, oldest first. Paid payments only. */
export function RevenueChart({ months }) {
  const total = months.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <ChartCard title="Revenue by month" summary={getSummary(months, total)}>
      {total > 0 && (
        <>
          <div aria-hidden="true" className="h-60 lg:h-72">
            <RevenueBars months={months} />
          </div>
          <MonthTable months={months} />
        </>
      )}
    </ChartCard>
  );
}
