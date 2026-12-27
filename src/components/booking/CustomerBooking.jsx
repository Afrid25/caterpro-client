"use client";

import { useSearchParams } from "next/navigation";
import { BookingDetails } from "./BookingDetails";
import { CUSTOMER_BOOKINGS_PATH } from "./bookingPaths";
import { BookingScreen } from "./BookingScreen";
import { CancelBooking } from "./CancelBooking";
import { SentNotice } from "./SentNotice";

// TODO C13: the pay button, when `canPay` is true.
/** One booking for its customer. The buttons follow the flags of the server. */
export function CustomerBooking() {
  const sentKind = useSearchParams().get("new");

  return (
    <BookingScreen listPath={CUSTOMER_BOOKINGS_PATH}>
      {({ booking, isLoading, refetch }) => (
        <BookingDetails
          booking={booking}
          people={{ customer: "you", manager: booking.manager?.businessName ?? "the caterer" }}
          contact={{
            title: "Caterer",
            facts: [
              ["Business", booking.manager?.businessName],
              ["Phone", booking.manager?.contactNumber],
            ],
          }}
          notice={booking.status === "pending" && <SentNotice kind={sentKind} />}
        >
          {booking.canCancel && <CancelBooking booking={booking} isDisabled={isLoading} onChanged={refetch} />}
        </BookingDetails>
      )}
    </BookingScreen>
  );
}
