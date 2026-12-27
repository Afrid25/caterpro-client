import { Suspense } from "react";
import { PaymentResult } from "@/components/payment/PaymentResult";
import { Skeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Payment result | CaterPro" };

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div role="status" className="page-x py-10 lg:py-16">
          <span className="sr-only">Loading</span>
          <Skeleton className="mx-auto h-72 max-w-lg rounded-xl" />
        </div>
      }
    >
      <PaymentResult />
    </Suspense>
  );
}
