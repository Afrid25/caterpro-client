"use client";

import Link from "next/link";
import { Flag } from "lucide-react";
import { BookingDetails } from "@/components/booking/BookingDetails";
import { BookingScreen } from "@/components/booking/BookingScreen";
import { IssueList } from "@/components/booking/IssueList";
import { ActionButton } from "@/components/shared/ActionButton";
import { buttonVariants } from "@/components/ui/button";
import { ADMIN_BOOKINGS_PATH } from "./adminBookings";
import { CUSTOMERS_PATH } from "./customersList";
import { FraudButton } from "./FraudButton";
import { MANAGERS_PATH } from "./managerTabs";

const ANSWER_INPUT = { name: "note", label: "Your answer", minLength: 5, maxLength: 500 };

function FraudNotice({ note }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-destructive/8 p-4">
      <Flag aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
      <div className="min-w-0">
        <p className="font-semibold">Marked as fraud. Only admins see this.</p>
        <p className="mt-1 break-words whitespace-pre-line">{note}</p>
      </div>
    </div>
  );
}

function ResolveButton({ booking, issue, isDisabled, onChanged }) {
  return (
    <ActionButton
      id={issue.id}
      label="Resolve"
      title="Resolve this issue?"
      description="The customer reads your answer on the booking page."
      path={`/bookings/${booking.id}/issues/${issue.id}/resolve`}
      textInput={ANSWER_INPUT}
      doneMessage="The issue is resolved."
      isDisabled={isDisabled}
      onChanged={onChanged}
    />
  );
}

function PeopleLinks({ customer, manager }) {
  const styles = buttonVariants({ variant: "outline" });
  return (
    <>
      {customer && <Link href={`${CUSTOMERS_PATH}/${customer.id}`} className={styles}>Open customer</Link>}
      {manager && <Link href={`${MANAGERS_PATH}/${manager.id}`} className={styles}>Open caterer</Link>}
    </>
  );
}

/** One booking for an admin. An admin answers issues and marks fraud, and never changes a state or a payment. */
export function AdminBooking() {
  return (
    <BookingScreen listPath={ADMIN_BOOKINGS_PATH}>
      {({ booking, isLoading, refetch }) => {
        const { customer, manager, issues, isFraudulent, fraudNote } = booking;
        const shared = { booking, isDisabled: isLoading, onChanged: refetch };
        return (
          <BookingDetails
            booking={booking}
            people={{ customer: customer?.name ?? "the customer", manager: manager?.businessName ?? "the caterer" }}
            contact={{
              title: "Customer and caterer",
              facts: [
                ["Customer", customer?.name],
                ["Email", customer?.email],
                ["Phone", customer?.phone],
                ["Caterer", manager?.businessName],
                ["Contact number", manager?.contactNumber],
              ],
            }}
            notice={
              <>
                {isFraudulent && <FraudNotice note={fraudNote} />}
                <IssueList issues={issues} renderAction={(issue) => <ResolveButton issue={issue} {...shared} />} />
              </>
            }
          >
            <PeopleLinks customer={customer} manager={manager} />
            <FraudButton {...shared} />
          </BookingDetails>
        );
      }}
    </BookingScreen>
  );
}
