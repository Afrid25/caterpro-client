import { Suspense } from "react";
import { CustomerOverview } from "@/components/dashboard/CustomerOverview";
import { StatsSkeleton } from "@/components/dashboard/StatsScreen";

export const metadata = { title: "Your overview | CaterPro" };

export default function CustomerDashboardPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Your overview</h1>
      <Suspense fallback={<StatsSkeleton />}>
        <CustomerOverview />
      </Suspense>
    </div>
  );
}
