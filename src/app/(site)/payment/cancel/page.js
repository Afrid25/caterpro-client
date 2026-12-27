import { Suspense } from "react";
import Link from "next/link";
import { CreditCard } from "lucide-react";
import { CUSTOMER_BOOKINGS_PATH } from "@/components/booking/bookingPaths";
import { PaymentCard } from "@/components/payment/PaymentCard";
import { Skeleton } from "@/components/shared/Skeletons";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Payment not completed | CaterPro" };

const BOOKING_ID = /^[0-9a-f]{24}$/;

async function BookingLink({ searchParams }) {
  const { booking } = await searchParams;
  const isId = typeof booking === "string" && BOOKING_ID.test(booking);
  return (
    <Link href={isId ? `${CUSTOMER_BOOKINGS_PATH}/${booking}` : CUSTOMER_BOOKINGS_PATH} className={buttonVariants()}>
      {isId ? "Back to the booking" : "Your bookings"}
    </Link>
  );
}

/** Stripe's Back link opens this page. It changes nothing: the same checkout can be continued. */
export default function PaymentCancelPage({ searchParams }) {
  return (
    <PaymentCard Icon={CreditCard} title="You left the payment page" text="No money was taken. You can pay later.">
      <Suspense fallback={<Skeleton className="h-11 w-full sm:w-44" />}>
        <BookingLink searchParams={searchParams} />
      </Suspense>
    </PaymentCard>
  );
}
