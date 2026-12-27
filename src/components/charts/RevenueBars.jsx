import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMonth, formatShortTaka, formatTaka } from "@/lib/format";

const TICK = { fill: "var(--muted-foreground)", fontSize: 12 };

function MonthTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { month, amount } = payload[0].payload;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-sm shadow-lg">
      <p className="text-muted-foreground">{formatMonth(month)}</p>
      <p className="font-semibold">{formatTaka(amount)}</p>
    </div>
  );
}

/** Only the drawing. It loads apart from the page, because the chart library is large. */
export default function RevenueBars({ months }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={months} accessibilityLayer={false} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis
          dataKey="month"
          tickFormatter={(month) => formatMonth(month).slice(0, 3)}
          tick={TICK}
          tickLine={false}
          axisLine={{ stroke: "var(--border)" }}
          minTickGap={4}
        />
        <YAxis tickFormatter={formatShortTaka} tick={TICK} tickLine={false} axisLine={false} width={52} tickCount={4} />
        <Tooltip content={<MonthTooltip />} cursor={{ fill: "var(--muted)" }} />
        <Bar dataKey="amount" fill="var(--chart-1)" radius={[4, 4, 0, 0]} maxBarSize={32} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}
