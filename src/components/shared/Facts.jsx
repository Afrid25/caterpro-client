/** A card with labels and values. `facts`: `[label, value]`. Rows without a value are left out. */
export function Facts({ title, facts }) {
  return (
    <section className="rounded-xl border bg-card p-5 shadow-card">
      <h2 className="text-lg font-semibold">{title}</h2>
      <dl className="mt-3 grid gap-3">
        {facts.filter(([, value]) => value).map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="break-words whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
