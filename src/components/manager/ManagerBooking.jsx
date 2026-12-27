"use client";

import { BookingDetails } from "@/components/booking/BookingDetails";
import { BookingScreen } from "@/components/booking/BookingScreen";
import { NextStepButton } from "./NextStepButton";
import { RequestActions } from "./RequestActions";
import { REQUESTS_PATH } from "./requestsList";
import { SameDateNotice } from "./SameDateNotice";

/** One request or event for the manager who owns the package. */
export function ManagerBooking() {
  return (
    <BookingScreen listPath={REQUESTS_PATH}>
      {({ booking, isLoading, refetch }) => {
        const { customer, status } = booking;
        return (
          <BookingDetails
            booking={booking}
            people={{ customer: customer?.name ?? "the customer", manager: "you" }}
            contact={{
              title: "Customer",
              facts: [
                ["Name", customer?.name],
                ["Phone", customer?.phone],
                ["Email", customer?.email],
              ],
            }}
            notice={<SameDateNotice booking={booking} />}
          >
            {status === "pending" && (
              <RequestActions booking={booking} isDisabled={isLoading} onChanged={refetch} />
            )}
            <NextStepButton booking={booking} isDisabled={isLoading} onChanged={refetch} />
          </BookingDetails>
        );
      }}
    </BookingScreen>
  );
}
