import { Suspense } from "react";
import { CustomerPayments } from "@/components/payment/CustomerPayments";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Your payments | CaterPro" };

export default function CustomerPaymentsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Your payments</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <CustomerPayments />
      </Suspense>
    </div>
  );
}
