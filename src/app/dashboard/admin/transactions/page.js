import { Suspense } from "react";
import { Transactions } from "@/components/payment/ReceivedPayments";
import { RowsSkeleton } from "@/components/shared/Skeletons";

export const metadata = { title: "Transactions | CaterPro" };

export default function TransactionsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Transactions</h1>
      <Suspense fallback={<RowsSkeleton />}>
        <Transactions />
      </Suspense>
    </div>
  );
}
