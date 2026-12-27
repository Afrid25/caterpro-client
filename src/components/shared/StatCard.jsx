/** One number from the API. Pass money through `formatTaka` first. */
export function StatCard({ label, value, note, Icon }) {
  return (
    <div className="flex h-full flex-col rounded-xl border bg-card p-4 shadow-card md:p-5">
      <div className="flex items-start justify-between gap-3 text-muted-foreground">
        <p className="text-sm font-medium">{label}</p>
        {Icon && <Icon aria-hidden="true" className="size-5 shrink-0" />}
      </div>
      <p className="mt-2 font-heading text-2xl font-bold break-words">{value}</p>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
}
