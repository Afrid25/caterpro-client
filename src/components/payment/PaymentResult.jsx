"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck, CircleX, Clock, LoaderCircle, SearchX, Undo2, UserRound, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { CUSTOMER_BOOKINGS_PATH } from "@/components/booking/bookingPaths";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatDateTime, formatTaka } from "@/lib/format";
import { withReturnPath } from "@/lib/returnPath";
import { PaymentCard } from "./PaymentCard";
import { CUSTOMER_PAYMENTS_PATH } from "./paymentPaths";
import { useVerifyPayment } from "./useVerifyPayment";

const RESULTS = {
  checking: {
    Icon: LoaderCircle,
    isSpinning: true,
    title: "Checking your payment",
    text: "We are asking Stripe for the result. This takes a few seconds.",
  },
  paid: { Icon: CircleCheck, tone: "good", title: "Payment received", text: "Thank you. Your booking is paid in full." },
  pending: {
    Icon: Clock,
    title: "No result yet",
    text: "Stripe has not finished this payment. Your booking changes to Paid as soon as it is done.",
  },
  failed: {
    Icon: CircleX,
    tone: "bad",
    title: "This payment was not completed",
    text: "No money was taken. Open the booking to pay again.",
  },
  refunded: { Icon: Undo2, title: "This payment was refunded", text: "The full amount was sent back to your card." },
  unknown: {
    Icon: WifiOff,
    title: "We could not check right now",
    text: "If you paid, your payment is safe. Check again in a moment.",
  },
  not_matched: {
    Icon: SearchX,
    title: "We could not match this payment",
    text: "This address does not belong to a payment of your account. Your payment history shows every payment.",
  },
  logged_out: {
    Icon: UserRound,
    title: "Log in to see the result",
    text: "Your session has ended. If you paid, your payment is safe.",
  },
};

const CAN_CHECK_AGAIN = ["pending", "unknown"];

function Receipt({ payment }) {
  const rows = [
    ["Package", payment.packageName],
    ["Amount", formatTaka(payment.amount)],
    ["Method", payment.method],
    ["Transaction ID", payment.transactionId],
    ["Paid on", formatDateTime(payment.paidAt)],
  ];
  return (
    <dl className="mt-6 grid w-full gap-3 rounded-xl bg-muted p-4 text-left">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt className="shrink-0 text-muted-foreground">{label}</dt>
          <dd className="min-w-0 text-right font-medium break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The page after Stripe. Reaching it proves nothing: only the answer of our server counts. */
export function PaymentResult() {
  const sessionId = useSearchParams().get("session_id");
  const { status, payment, isChecking, checkAgain } = useVerifyPayment(sessionId);

  useEffect(() => {
    // The id stops a second toast, because development mode runs effects twice.
    if (status === "paid") toast.success("Payment received.", { id: "payment-received" });
  }, [status]);

  return (
    <PaymentCard {...RESULTS[status]} details={status === "paid" && <Receipt payment={payment} />}>
      {CAN_CHECK_AGAIN.includes(status) && (
        <Button isLoading={isChecking} onClick={checkAgain}>
          Check again
        </Button>
      )}
      {status === "logged_out" && (
        <Link
          href={withReturnPath("/login", `/payment/success?session_id=${encodeURIComponent(sessionId)}`)}
          className={buttonVariants()}
        >
          Log in
        </Link>
      )}
      {payment && (
        <Link
          href={`${CUSTOMER_BOOKINGS_PATH}/${payment.bookingId}`}
          className={buttonVariants({ variant: status === "pending" ? "outline" : "default" })}
        >
          Open the booking
        </Link>
      )}
      {!["checking", "logged_out"].includes(status) && (
        <Link href={CUSTOMER_PAYMENTS_PATH} className={buttonVariants({ variant: "outline" })}>
          Payment history
        </Link>
      )}
    </PaymentCard>
  );
}
