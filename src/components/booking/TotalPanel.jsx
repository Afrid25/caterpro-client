import { formatTaka } from "@/lib/format";
import { getTotalError } from "@/lib/schemas/booking";

/** The total while typing. `total` is null when the number of guests cannot be used. */
export function getLiveTotal({ guests, pricePerPerson }) {
  return Number.isInteger(guests) && guests > 0 ? guests * pricePerPerson : null;
}

/** On tablets and desktops. The server works out the total again. */
export function TotalPanel({ item, guests, total, children }) {
  const { name, pricePerPerson, minGuests } = item;

  return (
    <aside aria-label="Total" className="hidden content-start gap-4 rounded-xl border bg-card p-5 shadow-card md:grid lg:sticky lg:top-24">
      <div>
        <p className="font-semibold break-words">{name}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {formatTaka(pricePerPerson)} per person, from {minGuests} guests
        </p>
      </div>
      <div role="status" className="border-t pt-4">
        {total === null ? (
          <p className="text-muted-foreground">Enter the number of guests to see the total.</p>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              {formatTaka(pricePerPerson)} × {guests} guests
            </p>
            <p className="mt-1 font-heading text-3xl font-bold break-words">{formatTaka(total)}</p>
            <p className="mt-2 text-sm font-medium text-destructive empty:hidden">{getTotalError(total)}</p>
          </>
        )}
      </div>
      <p className="text-sm text-muted-foreground">Pay online after the event. No advance.</p>
      {children}
    </aside>
  );
}

/** On phones. It stays on the screen, above the tab bar. */
export function TotalBar({ total, children }) {
  const totalError = total === null ? "" : getTotalError(total);

  return (
    <div className="fixed inset-x-0 bottom-tab-bar z-30 flex items-center gap-3 border-t bg-background px-4 py-3 md:hidden">
      <p className="min-w-0 flex-1 text-sm text-muted-foreground">
        {totalError ? "The total is outside the limit" : "Total, paid after the event"}
        <span className="block truncate text-lg font-semibold text-foreground">
          {total === null ? "Enter the guests" : formatTaka(total)}
        </span>
      </p>
      {children}
    </div>
  );
}
