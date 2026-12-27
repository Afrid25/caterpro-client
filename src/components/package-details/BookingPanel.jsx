"use client";

import { useState } from "react";
import { getPlanQuery } from "@/components/packages/packageQuery";
import { useAccount } from "@/hooks/useAccount";
import { MAX_GUESTS } from "@/lib/constants";
import { formatTaka } from "@/lib/format";
import { BookAction, getBlockReason } from "./BookAction";
import { GuestCounter } from "./GuestCounter";

function getGuestError(guests, minGuests) {
  if (guests < minGuests) return `This package starts from ${minGuests} guests.`;
  if (guests > MAX_GUESTS) return `Use at most ${MAX_GUESTS.toLocaleString("en-US")} guests.`;
  return "";
}

/** The action stays on the screen on phones, above the tab bar. */
function PhoneBar({ total, error, children }) {
  return (
    <div className="fixed inset-x-0 bottom-tab-bar z-30 flex items-center gap-3 border-t bg-background px-4 py-3 md:hidden">
      <p className="min-w-0 flex-1 text-sm text-muted-foreground">
        {error || (
          <>
            Estimated total
            <span className="block truncate text-lg font-semibold text-foreground">{formatTaka(total)}</span>
          </>
        )}
      </p>
      {children}
    </div>
  );
}

/** Works out the total for a number of guests. An estimate: the server decides the real total. */
export function BookingPanel({ item, plan }) {
  const { id, pricePerPerson, minGuests, isAvailable } = item;
  const [text, setText] = useState(String(Math.max(plan.guests ?? 0, minGuests)));
  const { user } = useAccount();

  const guests = Number(text);
  const error = getGuestError(guests, minGuests);
  const total = pricePerPerson * guests;
  const blockReason = getBlockReason({ user, isAvailable });
  const action = {
    bookingPath: `/packages/${id}/book?${getPlanQuery({ eventDate: plan.eventDate, guests })}`,
    isAvailable,
    isGuestCountValid: !error,
  };

  return (
    <section aria-label="Estimate and booking" className="grid gap-4 rounded-xl border p-5 shadow-card">
      <GuestCounter value={text} minGuests={minGuests} error={error} onChange={setText} />
      <div role="status">
        {!error && (
          <>
            <p className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-medium">Estimated total</span>
              <span className="font-heading text-2xl font-bold">{formatTaka(total)}</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {guests} guests × {formatTaka(pricePerPerson)}. You pay after the event.
            </p>
          </>
        )}
      </div>
      {blockReason && <p className="font-medium">{blockReason}</p>}
      <BookAction {...action} className="w-full max-md:hidden" />
      <PhoneBar total={total} error={error}>
        <BookAction {...action} />
      </PhoneBar>
    </section>
  );
}
