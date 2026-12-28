/** The frame of every chart. `summary` says in words what the chart shows. */
export function ChartCard({ title, summary, children }) {
  return (
    <section className="min-w-0 rounded-xl border bg-card p-5 shadow-card">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm break-words text-muted-foreground">{summary}</p>
      {children && <div className="mt-5">{children}</div>}
    </section>
  );
}
