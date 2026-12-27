"use client";

import { useSyncExternalStore } from "react";
import Form from "next/form";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/shared/FormField";
import { EVENT_CATEGORIES, MAX_GUESTS } from "@/lib/constants";

const subscribe = () => () => {};
const getToday = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
const getNoDate = () => undefined;

/** Opens /packages with the category chosen and the event details in the address. Works without JavaScript too. */
export function EventBar() {
  // Only the browser knows today's date: the page itself is built ahead of time.
  const today = useSyncExternalStore(subscribe, getToday, getNoDate);

  return (
    <Form
      action="/packages"
      aria-label="Plan your event"
      className="grid grid-cols-2 items-end gap-x-3 gap-y-4 rounded-xl bg-foreground p-4 text-background md:grid-cols-[1.3fr_1.2fr_1fr_auto] md:gap-4 md:p-6"
    >
      <FormField
        as="select"
        id="event-type"
        name="category"
        label="Event type"
        defaultValue=""
        className="col-span-2 text-sm md:col-span-1 [&_select]:text-foreground"
      >
        <option value="">Any event</option>
        {EVENT_CATEGORIES.map(({ slug, label }) => (
          <option key={slug} value={slug}>
            {label}
          </option>
        ))}
      </FormField>
      <FormField
        id="event-date"
        name="eventDate"
        type="date"
        label="Date"
        min={today}
        className="min-w-0 text-sm [&_input]:text-foreground"
      />
      <FormField
        id="event-guests"
        name="guests"
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_GUESTS}
        label="Guests"
        className="min-w-0 text-sm [&_input]:text-foreground"
      />
      <Button
        type="submit"
        variant="secondary"
        className="col-span-2 md:col-span-1 md:px-6 lg:pointer-fine:h-11 focus-visible:ring-background/60"
      >
        Find packages
      </Button>
    </Form>
  );
}
