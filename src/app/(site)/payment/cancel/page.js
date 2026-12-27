import Link from "next/link";
import { CreditCard } from "lucide-react";
import { CUSTOMER_BOOKINGS_PATH } from "@/components/booking/bookingPaths";
import { PaymentCard } from "@/components/payment/PaymentCard";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Payment not completed | CaterPro" };

const BOOKING_ID = /^[0-9a-f]{24}$/;

/** Stripe's Back link opens this page. It changes nothing: the same checkout can be continued. */
export default async function PaymentCancelPage({ searchParams }) {
  const { booking } = await searchParams;
  const isId = typeof booking === "string" && BOOKING_ID.test(booking);

  return (
    <PaymentCard Icon={CreditCard} title="You left the payment page" text="No money was taken. You can pay later.">
      <Link
        href={isId ? `${CUSTOMER_BOOKINGS_PATH}/${booking}` : CUSTOMER_BOOKINGS_PATH}
        className={buttonVariants()}
      >
        {isId ? "Back to the booking" : "Your bookings"}
      </Link>
    </PaymentCard>
  );
}
