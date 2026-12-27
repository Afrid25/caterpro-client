"use client";

import { useSearchParams } from "next/navigation";
import { PayButton } from "@/components/payment/PayButton";
import { PaymentNotice } from "@/components/payment/PaymentNotice";
import { BookingDetails } from "./BookingDetails";
import { CUSTOMER_BOOKINGS_PATH } from "./bookingPaths";
import { BookingScreen } from "./BookingScreen";
import { CancelBooking } from "./CancelBooking";
import { IssueList } from "./IssueList";
import { ReportIssue } from "./ReportIssue";
import { ReviewDialog } from "./ReviewDialog";
import { SentNotice } from "./SentNotice";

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
          notice={
            <>
              {booking.status === "pending" && <SentNotice kind={sentKind} />}
              {booking.canPay && <PaymentNotice payment={booking.payment} isChecking={isLoading} onCheck={refetch} />}
              <IssueList issues={booking.issues} />
            </>
          }
        >
          {booking.canPay && <PayButton booking={booking} isDisabled={isLoading} onChanged={refetch} />}
          {booking.canReview && <ReviewDialog booking={booking} isDisabled={isLoading} onChanged={refetch} />}
          {booking.canCancel && <CancelBooking booking={booking} isDisabled={isLoading} onChanged={refetch} />}
          <ReportIssue booking={booking} isDisabled={isLoading} onChanged={refetch} />
        </BookingDetails>
      )}
    </BookingScreen>
  );
}
