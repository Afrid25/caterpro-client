"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ErrorState } from "@/components/shared/ErrorState";
import { Facts } from "@/components/shared/Facts";
import { SideSheet } from "@/components/shared/SideSheet";
import { RowsSkeleton } from "@/components/shared/Skeletons";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { formatDate, formatDateTime, formatTaka } from "@/lib/format";

const FAILURE_REASONS = {
  session_expired: "The payment page expired before a card was accepted.",
  stripe_rejected: "Stripe did not open a payment page.",
};

function getTime(value) {
  return value && formatDateTime(value);
}

function PaymentFacts({ payment }) {
  return (
    <Facts
      title={formatTaka(payment.amount)}
      facts={[
        ["Transaction ID", payment.transactionId],
        ["Package", payment.packageName],
        ["Event date", payment.eventDate && formatDate(payment.eventDate)],
        ["Customer", payment.customer && `${payment.customer.name}\n${payment.customer.email}`],
        ["Caterer", payment.manager?.businessName],
        ["Method", payment.method],
        ["Started on", getTime(payment.createdAt)],
        ["Paid on", getTime(payment.paidAt)],
        ["Failed on", getTime(payment.failedAt)],
        ["Reason", FAILURE_REASONS[payment.failureReason]],
        ["Refund seen on", getTime(payment.refundedAt)],
      ]}
    />
  );
}

/** The server compares a pending payment with Stripe each time this loads. */
function Content({ id }) {
  const { data: payment, error, isLoading, refetch } = useApi(`/payments/${id}`);
  if (error) return <ErrorState error={error} onRetry={refetch} isRetrying={isLoading} />;
  if (!payment) return <RowsSkeleton count={2} />;

  return (
    <div className="grid gap-4">
      <StatusBadge status={payment.status} />
      <PaymentFacts payment={payment} />
      {payment.status === "pending" && (
        <Button variant="outline" isLoading={isLoading} onClick={refetch}>
          Check again
        </Button>
      )}
    </div>
  );
}

/** The Details button of a payment row. `onClosed` loads the list again, because opening can change the state. */
export function PaymentDetails({ payment, onClosed }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpenChange(nextIsOpen) {
    setIsOpen(nextIsOpen);
    if (!nextIsOpen) onClosed();
  }

  return (
    <SideSheet
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      title="Payment details"
      trigger={
        <Dialog.Trigger
          aria-label={`Details: ${payment.transactionId}`}
          className={buttonVariants({ variant: "outline" })}
        >
          Details
        </Dialog.Trigger>
      }
    >
      <Content id={payment.id} />
    </SideSheet>
  );
}
