import { Suspense } from "react";
import { ManagerPayments } from "@/components/payment/ReceivedPayments";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Payments | CaterPro" };

export default function ManagerPaymentsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Payments</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <ManagerPayments />
      </Suspense>
    </div>
  );
}
