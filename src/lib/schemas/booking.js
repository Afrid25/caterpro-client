import { z } from "zod";
import { EVENT_TYPES, MAX_BOOKING_TOTAL, MAX_GUESTS, MIN_BOOKING_TOTAL } from "@/lib/constants";
import { getDhakaDate } from "@/lib/dates";
import { formatTaka } from "@/lib/format";

/** Why a total cannot be paid online, or an empty text. */
export function getTotalError(total) {
  if (total > MAX_BOOKING_TOTAL) {
    return `Online payment allows at most ${formatTaka(MAX_BOOKING_TOTAL)} for one booking. Reduce the guests or choose another package.`;
  }
  if (total < MIN_BOOKING_TOTAL) return `The total must be at least ${formatTaka(MIN_BOOKING_TOTAL)}. Add more guests.`;
  return "";
}

/** Same limits as the server, which checks again. */
export function createBookingFormSchema({ minGuests, pricePerPerson }) {
  return z.object({
    eventType: z.enum(EVENT_TYPES, "Choose an event type."),
    eventDate: z
      .string()
      .min(1, "Choose a date.")
      .refine((value) => value > getDhakaDate(), "Choose a date after today."),
    location: z
      .string()
      .trim()
      .min(1, "Enter the event location.")
      .min(5, "Use at least 5 characters.")
      .max(200, "Use at most 200 characters."),
    // An empty number input gives NaN, which shows the first message.
    guests: z
      .number("Enter the number of guests.")
      .int("Use a whole number.")
      .min(minGuests, `This package starts from ${minGuests} guests.`)
      .max(MAX_GUESTS, `Use at most ${MAX_GUESTS.toLocaleString("en-US")} guests.`)
      .superRefine((guests, context) => {
        const message = getTotalError(guests * pricePerPerson);
        if (message) context.addIssue({ code: "custom", message });
      }),
    specialRequirements: z.string().trim().max(1000, "Use at most 1000 characters."),
  });
}
