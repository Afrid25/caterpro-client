/**
 * Bars with the name and the number written on each, so no color has to be understood.
 * `rows`: `{ id, label, count, color }`. The longest bar fills the width.
 */
export function BarList({ rows }) {
  const max = Math.max(...rows.map(({ count }) => count), 1);

  return (
    <ul className="grid gap-3">
      {rows.map(({ id, label, count, color }) => (
        <li key={id}>
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0 break-words">{label}</span>
            <span className="shrink-0 font-semibold tabular-nums">{count}</span>
          </div>
          <div aria-hidden="true" className="mt-1.5 h-2.5 rounded-r-sm bg-muted">
            <div className="h-full rounded-r-sm" style={{ width: `${(count / max) * 100}%`, backgroundColor: color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
