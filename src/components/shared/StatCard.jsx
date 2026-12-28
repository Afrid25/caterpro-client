/** One number from the API. Pass money through `formatTaka` first. */
export function StatCard({ label, value, note, Icon }) {
  return (
    <div className="flex h-full flex-col rounded-xl border bg-card p-4 shadow-card md:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 text-sm font-medium text-muted-foreground">{label}</p>
        {Icon && (
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary md:size-9">
            <Icon aria-hidden="true" className="size-4.5 md:size-5" />
          </span>
        )}
      </div>
      <p className="mt-2 font-heading text-2xl font-bold break-words">{value}</p>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
}
